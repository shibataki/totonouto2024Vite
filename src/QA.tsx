import { useState } from 'react'
import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Box,
	Divider,
	Typography,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { useSectionView } from './hooks/useSectionView'

const QAs: { Q: string; A: string[] }[] = [
	{
		Q: '利用人数の上限は何名ですか？',
		A: [
			'6名様までです。※男女利用可。7名以上でご利用したい場合はご相談ください。',
			'ご友人同士でのご利用はもちろん、カップルでのご利用も可能です。',
		],
	},
	{
		Q: '水風呂はありますか？',
		A: [
			'ご用意がございます。1名様ずつご利用くださいませ。',
			'2024年8月にチラーを設置いたしました。',
			'夏でも冷たい水風呂をお楽しみいただけます。',
		],
	},
	{
		Q: 'シャワーは何台ありますか？',
		A: [
			'2台ございます。',
			'3名様以上でご利用の場合は交互にご利用いただくようお願いいたします。',
		],
	},
	{
		Q: '何を持っていけば良いですか？',
		A: [
			'下記が必要になります。',
			'・水着：男性用のみ有料のレンタルがございます。女性用はございませんのでご注意くださいませ。',
			'※脱衣所を除くすべてのエリアで水着をご着用ください。',
		],
	},
	{
		Q: '男女での利用は可能ですか？',
		A: [
			'男女でご利用いただけます。',
			'ご友人同士でのご利用はもちろん、カップルでのご利用も可能です。',
		],
	},
	{
		Q: 'どのように予約しますか？',
		A: [
			'本Webページ下部「ご予約はこちらから」ボタンより予約ページにアクセスできます。',
		],
	},
	{
		Q: 'サウナ室では着衣が必要ですか？',
		A: ['必ず水着をご着用の上ご利用くださいませ。'],
	},
	{
		Q: '駐車場はありますか？',
		A: [
			'専用の駐車場はございません。',
			'近隣のコインパーキングをご利用ください。',
		],
	},
	{
		Q: 'アロマの持ち込みは可能ですか？',
		A: ['持ち込みはご遠慮ください。'],
	},
	{
		Q: 'ヴィヒタの持ち込みは可能ですか？',
		A: ['持ち込みはご遠慮ください。'],
	},
	{
		Q: '飲食物は持ち込み可能ですか？',
		A: [
			'お飲み物のみ持ち込み可能です。',
			'お食事はご遠慮ください。',
			'※アルコールの持ち込みはご遠慮ください。',
			'※ゴミの分別にご協力ください。',
		],
	},
	{
		Q: 'ロウリュはできますか？',
		A: [
			'セルフロウリュをお楽しみいただけます。',
			'オプション（有料）にてアロマ水もお楽しみいただけます。',
			'※水のかけ過ぎにご注意ください。ストーブの故障・サウナ室の温度低下につながります。',
			'また、かなり熱くなりますのでやけどにご注意ください。',
		],
	},
	{
		Q: '問い合わせしたい',
		A: [
			'公式LINE、もしくは下記のメールアドレスにご送信ください。',
			'お電話でのお問い合わせには対応しておりません。',
			'sauna.totonouto@gmail.com',
		],
	},
	{
		Q: 'キャンセルポリシーはありますか？',
		A: [
			'予約サイトに掲載しており、ご同意の上ご予約可能となっております。',
			'予約サイトより最新版をご確認くださいませ。',
		],
	},
	{
		Q: 'どこにありますか？',
		A: [
			'大阪府八尾市にあるサウナ施設です。',
			'〒581-0084',
			'住所：大阪府八尾市植松町5-5-15',
		],
	},
	{
		Q: 'タオルはありますか？',
		A: [
			'有料にてレンタル可能です。',
			'サウナハット等もございますので合わせてご利用くださいませ。',
		],
	},
]

export default function QA() {
	const [expanded, setExpanded] = useState<string | false>(false)

	const handleChange =
		(panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
			setExpanded(isExpanded ? panel : false)
		}

	const ref = useSectionView('qa', 'Q&A')

	return (
		<Box
			ref={ref}
			sx={{
				mt: { xs: 6, sm: 10 },
				mb: { xs: 6, sm: 8 },
				maxWidth: '720px',
				mx: 'auto',
			}}
		>
			<Typography
				variant='h2'
				sx={{
					color: '#FFF',
					textAlign: 'center',
					mb: { xs: 2, sm: 3 },
				}}
			>
				よくある質問（Q&A）
			</Typography>

			{QAs.map((content) => (
				<Accordion
					expanded={expanded === content.Q}
					onChange={handleChange(content.Q)}
					sx={{
						backgroundColor: '#333333',
						color: '#FFF',
						'&:before': { display: 'none' },
						mb: 0.5,
					}}
					key={content.Q}
				>
					<AccordionSummary
						expandIcon={<ExpandMoreIcon sx={{ color: '#FFF' }} />}
						aria-controls={content.Q}
						id={content.Q}
					>
						<Typography variant='body1' sx={{ flexGrow: 1, pr: 2 }}>
							{content.Q}
						</Typography>
					</AccordionSummary>
					<AccordionDetails sx={{ pt: 0 }}>
						<Divider
							sx={{ backgroundColor: 'rgba(255,255,255,0.2)', mb: 1.5 }}
						/>
						{content.A.map((ans, i) => (
							<Typography
								variant='body1'
								key={i}
								sx={{ mb: 0.75, lineHeight: 1.6 }}
							>
								{ans}
							</Typography>
						))}
					</AccordionDetails>
				</Accordion>
			))}
		</Box>
	)
}
