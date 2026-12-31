import { Suspense } from 'react'
import { Box, Typography } from '@mui/material'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import { useSectionView } from './hooks/useSectionView'

interface IntroductionCardProps {
	alt: string
	urls: string[]
	text: string[]
}

type IntroArray = {
	alt: string
	urls: string[]
	typo: string[]
}[]

const IntroObj: IntroArray = [
	{
		alt: '貸切サウナととのうと',
		urls: [
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Fgaikan.jpeg?alt=media&token=2769130d-57b9-46a6-bad5-fb8ef210e957',
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Flogo.jpeg?alt=media&token=3f69f620-342e-44a9-8918-91a596410b13',
		],
		typo: [
			'大阪の八尾にある完全予約制の貸切サウナ。',
			'お時間は1枠150分となります。',
			'2種類のサウナ室を同時にお楽しみいただけます。',
			'プライベートな個室の空間をたっぷりお楽しみください。カップル利用可能です。大阪でのサウナデートにいかがでしょうか。また、サウナ好きのご友人にもぜひぜひご紹介ください。',
			'ととのうとのサウナは水風呂付きになります。',
			'チラーを設置しておりますので、夏でも冷たい水風呂をお楽しみいただけます。',
		],
	},
	{
		alt: 'フタリサウナ',
		urls: [
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Ffutari2.jpeg?alt=media&token=40a51b52-b757-4e8f-91a0-6d72a4d357a1',
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Ffutari.jpeg?alt=media&token=3968d423-4f60-4dbe-a688-3214f2262d7b',
		],
		typo: [
			'店主こだわりのサウナ室でプライベートな空間をお楽しみください。',
			'小さな空間でのセルフロウリュは体感温度をグッと上昇させます。ぜひ一度ご体験ください。',
			'熱いサウナがお好みの方におすすめです。',
		],
	},
	{
		alt: 'イロリサウナ',
		urls: [
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Firori.jpeg?alt=media&token=1a3bd9b6-6c76-4d67-ad49-64f6f6d91e22',
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Firori2.jpeg?alt=media&token=44376ac3-aa29-40b1-99d4-66afaabc395d',
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Firori3.jpeg?alt=media&token=361dc426-6e2a-41ad-bf2a-9043fd84c6a8',
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Firori4.jpeg?alt=media&token=7527b22c-571c-4790-a734-9eb522444a9e',
		],
		typo: [
			'囲炉裏を囲み食事や暖をとり、家族と語らい合う日本古来の様式を取り入れたサウナ室。',
			'同時に6名様までご利用できる広さのサウナ室になります。プライベートな個室空間をお楽しみください。',
			'ご友人同士でお話を楽しんだり、カップルでゆったり過ごしたり、さまざまな入り方でお楽しみいただけます。',
		],
	},
	{
		alt: '野沢の壁',
		urls: [
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Fnozawa.jpeg?alt=media&token=e846c6de-c730-4052-bec8-697e368d6563',
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Fnozawa2.jpeg?alt=media&token=aab78cc2-a0a8-422d-b30e-2aa2570a9e22',
		],
		typo: [
			'フィンランドのスモークサウナから着想し、訪れる人を誘導する胴縁炙り仕上げの壁。',
			'熊取の大工 野澤棟梁により施工されました。',
		],
	},
	{
		alt: 'だるまの庭',
		urls: [
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Fdaruma.jpeg?alt=media&token=3f53663c-505d-49e7-99f7-a0279a6d723e',
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Fdaruma2.jpeg?alt=media&token=37202126-2219-4843-8cbe-5495114a9597',
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Fdaruma3.jpeg?alt=media&token=701c786b-8f2f-4676-9531-dd6bf7a7602c',
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Fdaruma4.jpeg?alt=media&token=4cc15789-1a86-4c62-a29f-648923b8e05d',
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Fdaruma5.jpeg?alt=media&token=03a13618-0a92-465c-983d-f2fcc3cf820e',
		],
		typo: [
			'外気浴するスペース。',
			'八尾の庭師 だるま 中塚氏により、2100年に森になることを想定し作庭されました。',
			'草花に囲まれた外気浴は格別です。',
			'最高のととのい空間での休憩をお楽しみください。',
		],
	},
	{
		alt: '豊岡の滝',
		urls: [
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Ftaki.jpeg?alt=media&token=a7aab4aa-a3e4-4b08-909f-5141774659b9',
		],
		typo: [
			'サウナを愛する皆様に是非とも体感いただきたい、頭上より降り注ぐ滝。',
			'頭からドバッと水を被りたい方におすすめです。※冬場は水がかなり冷たくなります。',
			'豊岡親子により施工されました。',
			'場所が少しわかりにくいですので、詳細は受付にておたずねください。',
		],
	},
	{
		alt: '立道の灯り',
		urls: [
			'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FIntroduction%2Ftatemichi.jpeg?alt=media&token=e5871b55-c1b2-452e-9fcb-c527c7514808',
		],
		typo: [
			'立道親子により施工されました。',
			'しっとりとした空間に明かりを灯します。',
			'夜の灯りも是非お楽しみください。カップルでもご友人同士でも楽しめる素敵な空間です。',
		],
	},
]

function IntroductionCard({ alt, urls, text }: IntroductionCardProps) {
	const settings = {
		dots: false,
		infinite: true,
		fade: true,
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		autoplay: false,
		adaptiveHeight: true,
	}

	return (
		<Box
			sx={{
				color: '#FFF',
				backgroundColor: '#3A3A3A',
				p: { xs: 2, sm: 3 },
				borderRadius: 1,
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'space-between',
				height: '100%',
				minWidth: 0, // ★これがないと react-slick が右にはみ出す
				boxSizing: 'border-box', // ★paddingを含めて100%に収める
			}}
		>
			<Box>
				<Typography variant='h3' sx={{ mb: 2 }}>
					{alt}
				</Typography>
				<Box sx={{ mb: 2 }}>
					{text.map((line, idx) => (
						<Typography variant='body1' key={idx} sx={{ mb: 0.75 }}>
							{line}
						</Typography>
					))}
				</Box>
			</Box>

			<Box sx={{ width: '100%', maxWidth: '400px', mx: 'auto', mt: 'auto' }}>
				<Suspense fallback={<div>Loading...</div>}>
					<Slider {...settings}>
						{urls.map((url, i) => (
							<Box
								component='img'
								src={url}
								alt={`${alt} ${i + 1}`}
								key={url}
								sx={{
									width: '100%',
									height: 'auto',
									objectFit: 'cover',
									display: 'block',
									borderRadius: 1,
								}}
							/>
						))}
					</Slider>
				</Suspense>
			</Box>
		</Box>
	)
}

export default function Introduction() {
	const ref = useSectionView('introduction', 'イントロダクション')
	return (
		<Box ref={ref} sx={{ mb: { xs: 6, sm: 8 } }}>
			<Typography
				variant='h2'
				sx={{
					textAlign: 'center',
					mb: { xs: 3, sm: 5 },
				}}
			>
				ととのうとの
				<Box component='br' sx={{ display: { xs: 'block', sm: 'none' } }} />
				施設一覧
			</Typography>

			<Box
				sx={{
					display: 'grid',
					gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
					gap: { xs: 3, sm: 4 },
				}}
			>
				{IntroObj.map((content, i) => (
					<IntroductionCard
						key={i}
						alt={content.alt}
						urls={content.urls}
						text={content.typo}
					/>
				))}
			</Box>
		</Box>
	)
}
