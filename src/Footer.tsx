import { Box, Link, Typography } from '@mui/material'

export default function Footer() {
	return (
		<Box
			sx={{
				backgroundColor: '#CF3636',
				height: { xs: '56px', sm: '64px' },
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			<Link
				href='https://squareup.com/appointments/book/80qow5lpnzjxk6/LKYP0BZWKK5VX/services'
				rel='nofollow noopener noreferrer'
				underline='none'
				sx={{
					width: '100%',
					height: '100%',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					'&:hover': {
						backgroundColor: '#b82e2e',
					},
				}}
			>
				<Typography
					component='span'
					variant='inherit'
					sx={{
						color: '#FFF',
						fontSize: { xs: '20px', sm: '24px', md: '28px' },
						fontWeight: 'bold',
						lineHeight: 1.2,
					}}
				>
					ご予約はこちらから
				</Typography>
			</Link>
		</Box>
	)
}
