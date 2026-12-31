import { Box } from '@mui/material'

const src =
	'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FTopLogo%2FTopLogo.jpeg?alt=media&token=9e567f4a-77cc-4bf6-b5cc-29032b789a77'

export default function TopLogo() {
	return (
		<Box
			sx={{
				display: 'flex',
				justifyContent: 'center',
				mb: { xs: 4, sm: 6 },
			}}
		>
			<Box
				component='img'
				src={src}
				alt='大阪府の貸切サウナととのうと'
				sx={{
					width: '100%',
					maxWidth: { xs: '100%', sm: '420px', md: '480px' }, // 横幅の上限
					maxHeight: '70vh', // PCでも1画面に収まる高さ上限
					height: 'auto',
					objectFit: 'contain',
					display: 'block',
				}}
			/>
		</Box>
	)
}
