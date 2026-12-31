import React from 'react'
import ReactDOM from 'react-dom/client'
import { marked } from 'marked'
import '../../src/index.css'
import { getArticleById } from '../../src/lib/articles'
import { ArticleLayout } from '../../src/ArticleLayout'

const doc = getArticleById('article14')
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
