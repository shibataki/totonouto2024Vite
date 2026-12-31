import './App.css'
import Header from './Header'
import TopLogo from './TopLogo'
import { Box, Container, Typography } from '@mui/material'

import Footer from './Footer'

import { ThemeProvider } from '@mui/material/styles'
import theme from './theme'
import Introduction from './Introduction'
import Price from './Price'
import GuideMap from './GuideMap'
import QA from './QA'
import Access from './Access'
import Campaign from './Campaign'
import Blog from './Blog'

function App() {
	return (
		<>
			<ThemeProvider theme={theme}>
				<Box sx={{ position: 'fixed', top: 0, zIndex: 1000, width: '100%' }}>
					<Header />
				</Box>
				<Typography variant='body1' align='center' sx={{ mt: 10, mb: 1 }}>
					2021年オープン/2024年リニューアル
				</Typography>
				<Typography variant='h1' sx={{ fontSize: '5vw' }} align='center'>
					プライベートな個室空間|大阪府|八尾市|完全予約制|
					<br />
					貸切サウナととのうと
				</Typography>

				<Container
					maxWidth='md'
					sx={{
						mt: { xs: 3, sm: 5 },
						mb: { xs: 10, sm: 12 },
						px: { xs: 2, sm: 3 },
					}}
				>
					<Box id='top'>
						<TopLogo />
					</Box>

					<Box id='introduction'>
						<Introduction />
					</Box>
					<Box id='price'>
						<Price />
					</Box>
					<Box id='guideMap'>
						<GuideMap />
					</Box>
					<Box id='qa'>
						<QA />{' '}
					</Box>

					<Box id='access'>
						<Access />
					</Box>
					<Box id='campaign'>
						<Campaign />
					</Box>
					<Box id='blog'>
						<Blog />
					</Box>
				</Container>

				<Box sx={{ position: 'fixed', bottom: 0, zIndex: 1000, width: '100%' }}>
					<Footer />
				</Box>
			</ThemeProvider>
		</>
	)
}

export default App
