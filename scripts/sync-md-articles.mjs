import fs from 'fs'
import path from 'path'

const rootDir = process.cwd()
const articlesDir = path.join(rootDir, 'src', 'content', 'articles')
const outRootDir = path.join(rootDir, 'articles')

if (!fs.existsSync(articlesDir)) {
	process.exit(0)
}

const mdFiles = fs
	.readdirSync(articlesDir)
	.filter((f) => f.endsWith('.md'))
	.sort()

for (const file of mdFiles) {
	const id = file.replace(/\.md$/, '')
	const dir = path.join(outRootDir, id)
	const htmlPath = path.join(dir, 'index.html')
	const mainPath = path.join(dir, 'main.tsx')

	fs.mkdirSync(dir, { recursive: true })

	if (!fs.existsSync(htmlPath)) {
		fs.writeFileSync(
			htmlPath,
			`<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${id} | ととのうと</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="./main.tsx"></script>
  </body>
</html>
`,
			'utf8',
		)
	}

	if (!fs.existsSync(mainPath)) {
		fs.writeFileSync(
			mainPath,
			`import React from 'react'
import ReactDOM from 'react-dom/client'
import { marked } from 'marked'
import '../../src/index.css'
import { getArticleById } from '../../src/lib/articles'
import { ArticleLayout } from '../../src/ArticleLayout'

const doc = getArticleById('${id}')
const html = doc ? marked.parse(doc.content) : '<p>記事が見つかりません。</p>'
const rootEl = document.getElementById('root')

if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      {doc ? (
        <ArticleLayout article={doc} htmlBody={String(html)} />
      ) : (
        <main className='article-page'>
          <p>記事が見つかりません。</p>
        </main>
      )}
    </React.StrictMode>,
  )
}
`,
			'utf8',
		)
	}
}
