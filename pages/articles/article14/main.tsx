import React from 'react'
import ReactDOM from 'react-dom/client'
import { marked } from 'marked'
import '../../src/index.css'
import { getArticleById } from '../../src/lib/articles'
import { ArticleLayout } from '../../src/ArticleLayout'

const doc = getArticleById('article14')
const html = doc ? marked.parse(doc.content) : '<p>記事が見つかりません。</p>'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ArticleLayout doc={doc} html={String(html)} />
  </React.StrictMode>,
)
