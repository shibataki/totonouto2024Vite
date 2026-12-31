export interface ArticleMeta {
	id: string
	slug: string
	title: string
	date: string
	description: string
	cta?: 'booking' | 'none'
}

export interface ArticleDoc {
	meta: ArticleMeta
	content: string
}

const rawModules = import.meta.glob('../content/articles/*.md', {
	query: '?raw',
	import: 'default',
	eager: true,
}) as Record<string, string>

function parseFrontmatter(raw: string): {
	data: Record<string, string>
	body: string
} {
	const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
	if (!match) {
		return { data: {}, body: raw.trim() }
	}

	const data: Record<string, string> = {}
	for (const line of match[1].split(/\r?\n/)) {
		const idx = line.indexOf(':')
		if (idx === -1) continue
		const key = line.slice(0, idx).trim()
		const value = line
			.slice(idx + 1)
			.trim()
			.replace(/^["']|["']$/g, '')
		data[key] = value
	}

	return { data, body: match[2].trim() }
}

export function getAllArticles(): ArticleDoc[] {
	return Object.entries(rawModules)
		.map(([path, raw]) => {
			const fileId = path.split('/').pop()?.replace(/\.md$/, '') ?? ''
			const { data, body } = parseFrontmatter(raw)
			const cta: 'booking' | 'none' = data.cta === 'none' ? 'none' : 'booking'
			const meta: ArticleMeta = {
				id: data.id || fileId,
				slug: data.slug || fileId,
				title: data.title || fileId,
				date: data.date || '',
				description: data.description || '',
				cta,
			}
			return { meta, content: body }
		})
		.sort((a, b) => b.meta.date.localeCompare(a.meta.date))
}

export function getArticleById(id: string): ArticleDoc | undefined {
	return getAllArticles().find((doc) => doc.meta.id === id)
}
