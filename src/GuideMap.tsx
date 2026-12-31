import { Box, Typography } from '@mui/material'
import { useSectionView } from './hooks/useSectionView'

export default function GuideMap() {
	const ref = useSectionView('GuideMap', '施設案内図')

	return (
		<Box
			ref={ref}
			sx={{
				mt: { xs: 6, sm: 10 },
				mb: { xs: 6, sm: 8 },
				color: '#FFF',
			}}
		>
			<Typography variant='h2' sx={{ textAlign: 'center' }}>
				施設図
				<Box component='br' sx={{ display: { xs: 'block', sm: 'none' } }} />
				<Box component='span' sx={{ display: { xs: 'none', sm: 'inline' } }}>
					・
				</Box>
				ご利用可能エリア
			</Typography>

			<Typography
				variant='body1'
				sx={{
					py: 2,
					textAlign: 'center',
				}}
			>
				イロリサウナ・フタリサウナの両方をご利用いただけます。
			</Typography>

			<Box
				component='img'
				src='https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FGuideMap%2FguidMap20250201.jpg?alt=media&token=1847d1aa-68fb-410c-bced-a94e31173f37'
				alt='施設案内図'
				sx={{
					width: '100%',
					maxWidth: '720px',
					height: 'auto',
					display: 'block',
					mx: 'auto',
					borderRadius: 1,
				}}
			/>
		</Box>
	)
}
