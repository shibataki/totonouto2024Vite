import { Box, Typography } from '@mui/material'
import { useSectionView } from './hooks/useSectionView'

export default function Campaign() {
	const ref = useSectionView('campaign', 'キャンペーン')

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
			<Typography variant='h2' sx={{ mb: { xs: 2, sm: 3 } }}>
				お得なキャンペーン
				<Box component='br' sx={{ display: { xs: 'block', sm: 'none' } }} />
				実施中
			</Typography>

			<Box
				sx={{
					backgroundColor: '#333333',
					borderRadius: 1,
					p: { xs: 2.5, sm: 4 },
				}}
			>
				<Typography
					variant='h3'
					sx={{
						mb: 1.5,
						color: '#FFD700',
						fontSize: { xs: '20px', sm: '24px' },
					}}
				>
					Instagram投稿で
					<Box component='br' sx={{ display: { xs: 'block', sm: 'none' } }} />
					ステッカープレゼント
				</Typography>
				<Typography variant='body1' sx={{ lineHeight: 1.7 }}>
					ご利用中にInstagramへ投稿いただいたお客様に、ステッカーを無料で配布しております。詳しくは受付までお問い合わせください。
				</Typography>
			</Box>
		</Box>
	)
}
