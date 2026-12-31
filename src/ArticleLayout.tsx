import React from 'react'
import { ThemeProvider } from '@mui/material/styles'
import theme from './theme'
import type { ArticleDoc } from './lib/articles'

interface Props {
	article: ArticleDoc
	htmlBody: string
}

export const ArticleLayout: React.FC<Props> = ({ article, htmlBody }) => {
	const { meta } = article

	return (
		<ThemeProvider theme={theme}>
			<main
				className='article-page'
				style={{
					backgroundColor: '#000000',
					color: '#FFFFFF',
					minHeight: '100vh',
					padding: '48px 16px 80px',
				}}
			>
				<style>{`
					.article-container {
						max-width: 720px;
						margin: 0 auto;
						line-height: 1.85;
					}
					.article-title {
						line-height: 1.4;
						margin: 8px 0 24px;
					}
					.article-body h2 {
						margin: 36px 0 12px;
						line-height: 1.45;
					}
					.article-body p,
					.article-body li {
						margin: 0 0 16px;
					}
                        .article-body img,
.article-figure img {
	display: block;
	width: 100%;
	max-width: 560px; /* 記事幅（720px）より少し絞って余白を作る */
	max-height: 420px; /* 縦長になりすぎるのを防止 */
	height: auto;
	object-fit: cover;
	margin: 24px auto;
	border-radius: 6px;
}
					.article-cta {
						margin-top: 40px;
						padding-top: 24px;
						border-top: 1px solid rgba(255, 255, 255, 0.2);
					}
					.article-footer {
						margin-top: 32px;
					}
					.article-page a {
						color: #99CCFF;
						text-decoration: underline;
						text-underline-offset: 3px;
					}
					.article-page a:hover {
						color: #CCE6FF;
					}
				`}</style>

				<article className='article-container'>
					<header className='article-header'>
						{meta.date && <p className='article-date'>{meta.date}</p>}
						<h1 className='article-title'>{meta.title}</h1>
					</header>

					<section
						className='article-body'
						dangerouslySetInnerHTML={{ __html: htmlBody }}
					/>

					{meta.cta !== 'none' && (
						<aside className='article-cta'>
							<p>貸切サウナ「ととのうと」のご予約はこちらから。</p>
							<a href='/#booking' className='cta-button'>
								予約ページへ進む
							</a>
						</aside>
					)}

					<footer className='article-footer'>
						<a href='/' className='back-link'>
							トップページへ戻る
						</a>
					</footer>
				</article>
			</main>
		</ThemeProvider>
	)
}
