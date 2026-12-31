import { Box, Link, Typography } from '@mui/material'
import MyImg from './MyImg'
import { useSectionView } from './hooks/useSectionView'

export default function Access() {
	const ref = useSectionView('access', 'アクセス')

	return (
		<Box
			ref={ref}
			sx={{
				color: '#FFF',
				textAlign: 'center',
				mt: { xs: 6, sm: 10 },
				mb: { xs: 6, sm: 8 },
				maxWidth: '720px',
				mx: 'auto',
			}}
		>
			<Typography
				variant='h2'
				sx={{
					mb: { xs: 3, sm: 4 },
				}}
			>
				アクセス
				<Box component='br' sx={{ display: { xs: 'block', sm: 'none' } }} />
				<Box component='span' sx={{ display: { xs: 'none', sm: 'inline' } }}>
					・
				</Box>
				店舗情報
			</Typography>

			<Box sx={{ maxWidth: '520px', mx: 'auto', mb: 3 }}>
				<MyImg
					src='https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2Faccess%2F%E5%BA%97%E8%88%97%E5%A4%96%E8%A6%B3.jpeg?alt=media&token=27b51396-e4f7-428c-b1eb-ab9059e859a4'
					alt='貸切サウナととのうと 外観'
				/>
			</Box>

			<Box sx={{ mb: 4, lineHeight: 1.8 }}>
				<Typography variant='body1' sx={{ fontWeight: 'bold', mb: 1 }}>
					店舗情報
				</Typography>
				<Typography variant='body1'>〒581-0084</Typography>
				<Typography variant='body1'>大阪府八尾市植松町5-5-15</Typography>
				<Link
					href='https://www.google.com/maps/place/%E8%B2%B8%E5%88%87%E3%82%B5%E3%82%A6%E3%83%8A%E3%81%A8%E3%81%A8%E3%81%AE%E3%81%86%E3%81%A8/@34.6161464,135.591077,17z/data=!3m1!4b1!4m6!3m5!1s0x6000d9fd0c5b2105:0x84d2c47a31899af3!8m2!3d34.616142!4d135.5936519!16s%2Fg%2F11rr3zld5c?entry=ttu'
					target='_blank'
					rel='nofollow noopener noreferrer'
					underline='hover'
					sx={{ color: '#99CCFF', display: 'inline-block', my: 1 }}
				>
					Googleマップはこちらをクリック
				</Link>
				<Typography variant='body1'>営業時間：10:00〜21:30</Typography>
				<Typography variant='body1'>定休日：火曜日,水曜日</Typography>
				<Typography variant='body1'>クレジットカード決済可</Typography>
			</Box>

			<Box sx={{ mb: 4 }}>
				<Typography variant='body1' sx={{ fontWeight: 'bold', mb: 0.5 }}>
					【電車でお越しのお客様へ】
				</Typography>
				<Typography variant='body1'>JR八尾駅から徒歩4分</Typography>
				<Typography variant='body1'>近鉄八尾駅から徒歩20分</Typography>
			</Box>

			<Box sx={{ mb: 3 }}>
				<Typography variant='body1' sx={{ fontWeight: 'bold', mb: 0.5 }}>
					【お車でお越しのお客様へ】
				</Typography>
				<Typography variant='body1'>
					専用の駐車場はございません。
					<br />
					近隣のコインパーキングをご利用ください。
				</Typography>
			</Box>
		</Box>
	)
}
