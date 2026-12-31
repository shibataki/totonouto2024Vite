import {
	Box,
	Card,
	CardActionArea,
	CardContent,
	CardMedia,
	Link,
	Typography,
} from '@mui/material'
import { useSectionView } from './hooks/useSectionView'
import { getAllArticles } from './lib/articles'

const DEFAULT_THUMBNAIL =
	'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FTopLogo%2Flogo512.jpeg?alt=media&token=31fe5aed-5208-44aa-8667-a6889e6645ff'

const cardContents: {
	title: string
	text: string
	date: string
	url: string
	image: string
	alt: string
}[] = [
	{
		title: 'サウナ用語集',
		text: 'ととのうと店主がサウナ用語をまとめました。今更聞けないサウナ用語！ぜひチェックしてみてください。誤りのご指摘や追記してほしい用語など募集中です。気軽に店主にお声がけください。',
		date: '2024/07/14',
		url: '/saunaWords/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2Fothers%2FsaunaWords%2FwordsTop.jpeg?alt=media&token=92d34d2c-6a2e-4ebe-9ff6-90cd9dd9a154',
		alt: 'サウナ用語集',
	},
	{
		title: '貸切サウナととのうととは',
		text: '貸切サウナととのうとを店主自らご紹介。ととのうとの基本情報はもちろん、工事の裏側や店主の想いなどがわかるかも。',
		date: '2024/07/15',
		url: '/articles/article1/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2Fothers%2F%E5%BA%97%E8%88%97%E5%A4%96%E8%A6%B3.jpeg?alt=media&token=e3c2f762-f02e-4fea-b206-f41e07eef0d9',
		alt: 'ととのうと外観',
	},
	{
		title: '店主がお店を始めたわけ',
		text: '貸切サウナととのうと 店主がお店を始めた理由をちょっぴりご紹介します。',
		date: '2024/07/15',
		url: '/articles/article2/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FTopLogo%2Flogo512.jpeg?alt=media&token=31fe5aed-5208-44aa-8667-a6889e6645ff',
		alt: 'ととのうとロゴ',
	},
	{
		title: 'サウナオーナーは営業後にサウナに入るのか？',
		text: '貸切サウナととのうとの店主はバカがつくほどのサウナ好き。きっと営業終わりにサウナを満喫しているんでしょうね。。。',
		date: '2024/07/15',
		url: '/articles/article3/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FTopLogo%2Flogo512.jpeg?alt=media&token=31fe5aed-5208-44aa-8667-a6889e6645ff',
		alt: 'ととのうとロゴ',
	},
	{
		title: 'ととのうとプチリニューアル？',
		text: '2024年7月のプチリニューアルのお知らせ。',
		date: '2024/07/21',
		url: '/articles/article4/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FTopLogo%2Flogo512.jpeg?alt=media&token=31fe5aed-5208-44aa-8667-a6889e6645ff',
		alt: 'ととのうとロゴ',
	},
	{
		title: 'ととのうとの予約方法',
		text: '貸切サウナととのうとの予約方法をご紹介。',
		date: '2024/07/24',
		url: '/articles/article5/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FTopLogo%2Flogo512.jpeg?alt=media&token=31fe5aed-5208-44aa-8667-a6889e6645ff',
		alt: 'ととのうとロゴ',
	},
	{
		title: '大阪八尾のサウナ飯',
		text: '貸切サウナととのうとの店主が近隣のサウナ飯をご紹介。',
		date: '2024/07/27',
		url: '/articles/article6/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2Fothers%2Farticle6%2Fsankakumeshi.jpeg?alt=media&token=d9a7adb7-4427-4bdb-b99f-4b9692d9370d',
		alt: '鉄板炒飯',
	},
	{
		title: 'サウナの本場北欧へ、店主のフィンランドサウナ旅。2019.09の旅行記',
		text: '貸切サウナととのうとのオープン前。サウナの本場北欧、フィンランドへのサウナ旅のお話。2019.09の旅行記をご紹介。',
		date: '2024/08/01',
		url: '/articles/article7/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2Fothers%2Farticle7%2Farticle7-1.jpeg?alt=media&token=c7832c97-46b7-4c39-9ce8-e981e5735066',
		alt: 'フィンランドの湖',
	},
	{
		title:
			'フィンランドで有名なおすすめサウナ9選：ととのうと店主が実際に経験した究極のリラックス体験をご紹介',
		text: 'サウナの本場フィンランドのおすすめサウナ施設をご紹介。ととのうと店主の実体験を交えてご紹介します。国の文化としてのサウナの魅力と訪れるべき有名なスポットを詳しく説明します。',
		date: '2024/08/11',
		url: '/articles/article8/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2Fothers%2Farticle8%2FRajaportin3.jpeg?alt=media&token=aa8e8760-46d0-488d-8f99-33d798343ab8',
		alt: 'フィンランドのサウナ',
	},
	{
		title:
			'サウナ好きのご友人へのプレゼントに最適！貸切サウナととのうとeギフトカードのご利用方法',
		text: 'サウナ好きのご友人や貸切サウナのプレゼントはいかがでしょうか。本記事では貸切サウナをプレゼントできるeギフトカードの購入方法とご利用方法を紹介します。',
		date: '2024/09/01',
		url: '/articles/article9/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FTopLogo%2Flogo512.jpeg?alt=media&token=31fe5aed-5208-44aa-8667-a6889e6645ff',
		alt: 'ととのうとロゴ',
	},
	{
		title:
			'「貸切サウナととのうと」が「ななめうえトラベル」にて紹介されました。',
		text: '「貸切サウナととのうと」で心も体もリセット！贅沢プライベートサウナで自然を満喫',
		date: '2024/11/09',
		url: 'https://nanameue-travel.com/oosaka-sauna-totonouto/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FTopLogo%2Flogo512.jpeg?alt=media&token=31fe5aed-5208-44aa-8667-a6889e6645ff',
		alt: 'ととのうとロゴ',
	},
	{
		title: '新アロマ入荷！セルフロウリュでお楽しみいただけます。',
		text: '新たに入荷した5種類の天然アロマとその特徴についてご紹介いたします。',
		date: '2024/12/06',
		url: '/articles/article10/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2Fothers%2Farticle10%2F%E3%82%A2%E3%83%AD%E3%83%9E.jpeg?alt=media&token=d049b81c-2648-4c79-9df7-ec7f869bf725',
		alt: 'アロマオイル',
	},
	{
		title: '貸切サウナととのうとのお庭 - 大阪で草花を楽しむ冬の外気浴',
		text: '完全貸切のサウナと草花に囲まれたお庭で心身ともにリフレッシュ。冬支度をととのえたお庭で外気浴を楽しむのはいかがでしょうか。プライベート空間での温かいひとときをお楽しみください。',
		date: '2024/12/29',
		url: '/articles/article11/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2Fothers%2Farticle11%2Fniwa1.jpeg?alt=media&token=250f3e6d-fbae-43cf-bffc-e4e307b7575a',
		alt: 'ととのうとのお庭',
	},
	{
		title:
			'貸切サウナを利用したことがない人が最初に不安に思うこと【初めての方向け】',
		text: '貸切サウナが初めてで不安な方へ。他人の目を気にせず、自分のペースで利用できる貸切サウナの魅力や、よくある不安を分かりやすく解説します。',
		date: '2025/12/20',
		url: '/articles/article12/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FTopLogo%2Flogo512.jpeg?alt=media&token=31fe5aed-5208-44aa-8667-a6889e6645ff',
		alt: 'ととのうとロゴ',
	},
	{
		title: '2025/4/13(日)に第二回サ談会を開催します。',
		text: 'サウナに入って、ご飯を食べて、語らい合うひととき…大阪府八尾市の貸切サウナ「ととのうと」を開放し、風呂文化に触れるひとときを企画します。サウナって？熱くない？苦しくない？初心者の方でも、馴染みのない方でも、愉しめる場を提供いたします。',
		date: '2025/03/16',
		url: 'https://square.link/u/BFtRaccQ',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2Fothers%2F%E3%82%B5%E8%AB%87%E4%BC%9A%2F%E3%82%B5%E8%AB%87%E4%BC%9A_02_%E3%82%A2%E3%83%BC%E3%83%88%E3%83%9B%E3%82%99%E3%83%BC%E3%83%88%E3%82%99%201.jpeg?alt=media&token=b9745725-fc92-4838-a8d4-acf50681056a',
		alt: '第二回サ談会',
	},
	{
		title: '「貸切サウナととのうと」で過ごす1日',
		text: '忙しい日常から少し離れて、何もしない時間を。貸切サウナ「ととのうと」で過ごす1日を、初めての方にも分かりやすく紹介します。',
		date: '2025/12/24',
		url: '/articles/article13/',
		image:
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FTopLogo%2Flogo512.jpeg?alt=media&token=31fe5aed-5208-44aa-8667-a6889e6645ff',
		alt: 'ととのうとロゴ',
	},
]

const mdCardContents = getAllArticles().map((doc) => {
	const meta = doc.meta as {
		id?: string
		slug?: string
		title?: string
		description?: string
		date?: string
		image?: string
		alt?: string
	}
	const articleKey =
		(doc as { slug?: string; id?: string }).slug ??
		(doc as { slug?: string; id?: string }).id ??
		meta.slug ??
		meta.id ??
		'article14'
	const normalizedKey = articleKey.replace(/^\/+|\/+$/g, '')

	return {
		title: meta.title ?? normalizedKey,
		text: meta.description ?? '',
		date: meta.date ?? '2026/12/31',
		url: `/articles/${normalizedKey}/`, // ← ここだけ変更
		image: meta.image ?? DEFAULT_THUMBNAIL,
		alt: meta.alt ?? meta.title ?? normalizedKey,
	}
})

const mergedContents = [
	...cardContents,
	...mdCardContents.filter(
		(md) => !cardContents.some((existing) => existing.url === md.url),
	),
]

const sortedContents = [...mergedContents].sort(
	(a, b) => Date.parse(b.date) - Date.parse(a.date),
)

export default function Blog() {
	const ref = useSectionView('blog', 'ブログ')

	return (
		<Box
			ref={ref}
			sx={{
				color: '#FFF',
				mt: { xs: 6, sm: 10 },
				mb: { xs: 8, sm: 12 },
			}}
		>
			<Typography variant='h2' align='center' sx={{ mb: { xs: 3, sm: 5 } }}>
				店主のブログ
			</Typography>

			<Box
				sx={{
					display: 'grid',
					gridTemplateColumns: {
						xs: '1fr',
						sm: '1fr 1fr',
						md: '1fr 1fr 1fr',
					},
					gap: { xs: 2.5, sm: 3 },
				}}
			>
				{sortedContents.map((contents) => {
					const isExternal = contents.url.startsWith('http')
					return (
						<Link
							href={contents.url}
							target={isExternal ? '_blank' : undefined}
							rel={isExternal ? 'noopener noreferrer' : undefined}
							sx={{ textDecoration: 'none', display: 'block', height: '100%' }}
							key={contents.url}
						>
							<Card
								sx={{
									height: '100%',
									backgroundColor: '#1A1A1A',
									color: '#FFF',
									border: '1px solid rgba(255, 255, 255, 0.2)',
									transition: 'border-color 0.2s ease',
									'&:hover': {
										borderColor: '#FFF',
									},
								}}
							>
								<CardActionArea
									sx={{
										height: '100%',
										display: 'flex',
										flexDirection: 'column',
										alignItems: 'stretch',
										justifyContent: 'flex-start',
									}}
								>
									<CardMedia
										component='img'
										image={contents.image}
										alt={contents.alt}
										sx={{
											width: '100%',
											aspectRatio: '16 / 10',
											objectFit: 'cover',
										}}
									/>
									<CardContent
										sx={{
											flexGrow: 1,
											display: 'flex',
											flexDirection: 'column',
											justifyContent: 'space-between',
											p: 2,
										}}
									>
										<Box>
											<Typography
												gutterBottom
												variant='h3'
												component='div'
												sx={{
													fontSize: { xs: '16px', sm: '17px' },
													lineHeight: 1.4,
													mb: 1,
												}}
											>
												{contents.title}
											</Typography>
											<Typography
												variant='body2'
												sx={{
													color: 'rgba(255, 255, 255, 0.8)',
													lineHeight: 1.6,
												}}
											>
												{contents.text}
											</Typography>
										</Box>
										<Typography
											variant='body2'
											align='right'
											sx={{
												mt: 2,
												color: 'rgba(255, 255, 255, 0.6)',
												fontSize: '12px',
											}}
										>
											{contents.date}
										</Typography>
									</CardContent>
								</CardActionArea>
							</Card>
						</Link>
					)
				})}
			</Box>
		</Box>
	)
}
