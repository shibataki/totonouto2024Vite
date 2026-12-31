import { Box, Typography } from '@mui/material'
import MyImg from './MyImg'
import { useSectionView } from './hooks/useSectionView'

const saunaItems = [
	{ name: 'ルーム料金（事前決済）', price: '¥9,800' },
	{ name: '当日利用料（1名様あたり）', price: '¥1,000' },
]

const drinkItems = [
	{ id: '1', name: 'シャリシャリオロポ', price: '¥500' },
	{ id: '2', name: 'オロナミンC', price: '¥200' },
	{ id: '3', name: 'ポカリスエット', price: '¥300' },
	{ id: '4', name: 'イオンウォーター', price: '¥300' },
	{ id: '5', name: 'ミネラルウォーター', price: '¥150' },
]

const rentalItems = [
	{ id: '1', name: '2点セット', price: '¥1,000' },
	{ id: '2', name: 'ポンチョ', price: '¥800' },
	{ id: '3', name: 'サウナハット', price: '¥500' },
	{ id: '4', name: 'フェイスタオル', price: '¥400' },
	{ id: '5', name: 'バスタオル', price: '¥800' },
	{ id: '6', name: '水着｜男性用', price: '¥500' },
]

const aromaItems = [
	{ id: '1', name: 'ヴィヒタブレンド', price: '¥400' },
	{ id: '2', name: 'ずっとウッド', price: '¥400' },
]

const amenitiesName: string[] = [
	'ドライヤー',
	'化粧水',
	'乳液',
	'クレンジング',
	'綿棒',
	'シャンプー',
	'コンディショナー',
	'ボディソープ',
	'砂時計（5分）',
]

function SectionTitle({ children }: { children: string }) {
	return (
		<Typography
			variant='inherit'
			sx={{
				textAlign: 'center',
				mt: { xs: 5, sm: 6 },
				mb: 3,
				fontSize: { xs: '20px', sm: '24px' },
				fontWeight: 'bold',
			}}
		>
			{children}
		</Typography>
	)
}

function VerticalPriceList({
	items,
	large = false,
}: {
	items: { name: string; price: string }[]
	large?: boolean
}) {
	return (
		<Box
			sx={{
				display: 'flex',
				flexWrap: 'wrap',
				justifyContent: 'center',
				gap: { xs: 2.5, sm: 4 },
				mb: 2,
			}}
		>
			{items.map((item) => (
				<Box
					key={item.name}
					sx={{
						display: 'flex',
						flexDirection: 'column',
						alignItems: 'center',
						minWidth: large
							? { xs: '110px', sm: '140px' }
							: { xs: '64px', sm: '80px' },
					}}
				>
					<Typography
						variant='inherit'
						sx={{
							writingMode: 'vertical-rl',
							textOrientation: 'upright',
							fontSize: large
								? { xs: '18px', sm: '22px' }
								: { xs: '14px', sm: '16px' },
							minHeight: large ? '180px' : '140px',
							mb: 1.5,
							lineHeight: 1.4,
						}}
					>
						{item.name}
					</Typography>
					<Typography
						variant='inherit'
						sx={{
							fontSize: large
								? { xs: '16px', sm: '18px' }
								: { xs: '14px', sm: '15px' },
						}}
					>
						{item.price}
					</Typography>
				</Box>
			))}
		</Box>
	)
}

export default function Price() {
	const ref = useSectionView('price', '料金')

	return (
		<Box
			ref={ref}
			sx={{
				color: '#FFF',
				px: { xs: 1, sm: 3 },
				mb: { xs: 6, sm: 8 },
			}}
		>
			<Typography
				variant='h2'
				sx={{
					textAlign: 'center',
					mt: { xs: 4, sm: 6 },
					mb: 2,
				}}
			>
				ご利用料金
				<Box component='br' sx={{ display: { xs: 'block', sm: 'none' } }} />
				<Box component='span' sx={{ display: { xs: 'none', sm: 'inline' } }}>
					・
				</Box>
				サービス内容
			</Typography>

			<SectionTitle>サウナ貸切料金（150分）</SectionTitle>
			<VerticalPriceList items={saunaItems} large />
			<Typography
				variant='body1'
				sx={{
					textAlign: 'center',
					mt: 1,
					fontSize: { xs: '13px', sm: '14px' },
				}}
			>
				※イロリサウナとフタリサウナの両方をご利用いただけます。
			</Typography>

			<SectionTitle>ドリンク</SectionTitle>
			<VerticalPriceList items={drinkItems} />
			<Box sx={{ maxWidth: '480px', mx: 'auto', mt: 2 }}>
				<MyImg
					src='https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2Fprice%2Foropo.jpeg?alt=media&token=9e26d098-18aa-4750-9f50-d6e83be0a549'
					alt='シャリシャリオロポ'
				/>
			</Box>

			<SectionTitle>サウナグッズレンタル</SectionTitle>
			<VerticalPriceList items={rentalItems} />

			<SectionTitle>ロウリュ用アロマ</SectionTitle>
			<VerticalPriceList items={aromaItems} />

			<SectionTitle>アメニティ（無料）</SectionTitle>
			<Box
				sx={{
					display: 'flex',
					flexWrap: 'wrap',
					justifyContent: 'center',
					gap: { xs: 2, sm: 3.5 },
				}}
			>
				{amenitiesName.map((name) => (
					<Typography
						variant='inherit'
						key={name}
						sx={{
							writingMode: 'vertical-rl',
							textOrientation: 'upright',
							fontSize: { xs: '14px', sm: '16px' },
							lineHeight: 1.4,
						}}
					>
						{name}
					</Typography>
				))}
			</Box>
		</Box>
	)
}
