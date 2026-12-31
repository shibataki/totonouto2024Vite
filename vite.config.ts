import fs from 'fs'
import path, { resolve } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const ARTICLES_DIR = resolve(__dirname, 'src/content/articles')

function getMarkdownArticleInputs(): Record<string, string> {
	if (!fs.existsSync(ARTICLES_DIR)) return {}
	const entries: Record<string, string> = {}

	for (const file of fs
		.readdirSync(ARTICLES_DIR)
		.filter((f) => f.endsWith('.md'))
		.sort()) {
		const id = file.replace(/\.md$/, '')
		const nestedHtmlPath = resolve(__dirname, 'articles', id, 'index.html')
		const legacyHtmlPath = resolve(__dirname, id, 'index.html')

		if (fs.existsSync(nestedHtmlPath)) {
			entries[id] = nestedHtmlPath
		} else if (fs.existsSync(legacyHtmlPath)) {
			entries[id] = legacyHtmlPath
		}
	}
	return entries
}

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [react()],
	assetsInclude: ['robots.txt'],
	root: resolve(__dirname, './'),
	build: {
		outDir: resolve(__dirname, 'dist'),
		rollupOptions: {
			input: {
				main: resolve(__dirname, 'index.html'),
				saunaWords: resolve(__dirname, 'saunaWords/index.html'),
				article1: resolve(__dirname, 'articles/article1/index.html'),
				article2: resolve(__dirname, 'articles/article2/index.html'),
				article3: resolve(__dirname, 'articles/article3/index.html'),
				article4: resolve(__dirname, 'articles/article4/index.html'),
				article5: resolve(__dirname, 'articles/article5/index.html'),
				article6: resolve(__dirname, 'articles/article6/index.html'),
				article7: resolve(__dirname, 'articles/article7/index.html'),
				article8: resolve(__dirname, 'articles/article8/index.html'),
				article9: resolve(__dirname, 'articles/article9/index.html'),
				article10: resolve(__dirname, 'articles/article10/index.html'),
				article11: resolve(__dirname, 'articles/article11/index.html'),
				article12: resolve(__dirname, 'articles/article12/index.html'),
				article13: resolve(__dirname, 'articles/article13/index.html'),
				...getMarkdownArticleInputs(),
			},
		},
	},
})
