import { useState } from 'react'
import {
	AppBar,
	Box,
	Drawer,
	IconButton,
	Link,
	List,
	ListItem,
	ListItemButton,
	Toolbar,
	Typography,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { Link as Scroll } from 'react-scroll'

type IconObj = { name: string; url: string; url2: string }
const Icons: IconObj[] = [
	{
		name: '貸切サウナととのうとの公式LINE',
		url: 'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FHeader%2FLINE.png?alt=media&token=143a3c7c-fb0e-4529-994a-9caf2e851200',
		url2: 'https://lin.ee/vQYTxe4',
	},
	{
		name: '貸切サウナととのうとのX',
		url: 'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FHeader%2FX.png?alt=media&token=60f0e54c-05da-4ef2-ac51-3385b570b02c',
		url2: 'https://twitter.com/sauna_totonouto',
	},
	{
		name: '貸切サウナととのうとのInstagram',
		url: 'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FHeader%2FInstagram.png?alt=media&token=71d0b586-2a87-4c24-a51c-ef54e4f4c3d4',
		url2: 'https://www.instagram.com/sauna_totonouto/?hl=ja',
	},
	{
		name: '貸切サウナととのうとのFacebook',
		url: 'https://firebasestorage.googleapis.com/v0/b/totonouto.appspot.com/o/img%2FHeader%2Ffacebook.png?alt=media&token=0f10422b-2692-47d2-aca3-9d5e7b6fc912',
		url2: 'https://www.facebook.com/sauna.totonouto',
	},
]

const scrollItems: { id: string; text: string }[] = [
	{ id: 'top', text: 'ページ最上部' },
	{ id: 'introduction', text: '施設紹介' },
	{ id: 'price', text: '料金' },
	{ id: 'guideMap', text: 'フロアマップ' },
	{ id: 'qa', text: 'よくある質問' },
	{ id: 'access', text: 'アクセス' },
	{ id: 'campaign', text: 'キャンペーン' },
	{ id: 'blog', text: '店主のブログ' },
]

export default function Header() {
	const [isOpen, setIsOpen] = useState<boolean>(false)

	return (
		<AppBar position='static'>
			<Toolbar
				variant='dense'
				sx={{
					backgroundColor: '#000',
					minHeight: { xs: '44px', sm: '52px' },
					px: { xs: 1.5, sm: 3 },
				}}
			>
				<IconButton
					edge='start'
					color='inherit'
					aria-label='menu'
					onClick={() => setIsOpen(true)}
					sx={{ mr: { xs: 1, sm: 2 } }}
				>
					<MenuIcon />
				</IconButton>

				<Drawer anchor='left' open={isOpen} onClose={() => setIsOpen(false)}>
					<Box
						onClick={() => setIsOpen(false)}
						sx={{
							backgroundColor: '#3a3a3a',
							height: '100%',
							minWidth: { xs: 200, sm: 240 },
						}}
					>
						<List>
							{scrollItems.map((content) => (
								<ListItem disablePadding key={content.id}>
									<ListItemButton>
										<Scroll
											to={content.id}
											smooth={true}
											duration={600}
											offset={-60}
											onClick={() => setIsOpen(false)}
											style={{ width: '100%' }}
										>
											<Typography
												component='span'
												variant='inherit'
												sx={{
													fontSize: { xs: '18px', sm: '20px' },
													color: '#FFF',
													lineHeight: 1.5,
												}}
											>
												{content.text}
											</Typography>
										</Scroll>
									</ListItemButton>
								</ListItem>
							))}
							<ListItem disablePadding>
								<Link
									href='/saunaWords/'
									sx={{ textDecoration: 'none', width: '100%' }}
								>
									<ListItemButton>
										<Typography
											component='span'
											variant='inherit'
											sx={{
												fontSize: { xs: '18px', sm: '20px' },
												color: '#FFF',
												lineHeight: 1.5,
											}}
										>
											サウナ用語集
										</Typography>
									</ListItemButton>
								</Link>
							</ListItem>
							<ListItem disablePadding>
								<Link
									href='https://sauna-ikitai.com/saunas/11891'
									sx={{ textDecoration: 'none', width: '100%' }}
								>
									<ListItemButton>
										<Typography
											component='span'
											variant='inherit'
											sx={{
												fontSize: { xs: '18px', sm: '20px' },
												color: '#FFF',
												lineHeight: 1.5,
											}}
										>
											サウナイキタイ
										</Typography>
									</ListItemButton>
								</Link>
							</ListItem>
						</List>
					</Box>
				</Drawer>

				<Typography
					component='div'
					variant='inherit'
					sx={{
						fontSize: { xs: '10px', sm: '12px', md: '13px' },
						lineHeight: 1.3,
						color: '#FFF',
						mr: 1,
					}}
				>
					貸切サウナととのうと
					<Box component='br' sx={{ display: { xs: 'block', md: 'none' } }} />
					<Box component='span' sx={{ display: { xs: 'none', md: 'inline' } }}>
						{' '}
						｜{' '}
					</Box>
					関西/大阪/プライベートな個室空間でととのう
				</Typography>

				<Box
					sx={{
						ml: 'auto',
						display: 'flex',
						alignItems: 'center',
						gap: { xs: 0.75, sm: 1.5 },
						flexShrink: 0,
					}}
				>
					{Icons.map((icon) => (
						<Box component='a' href={icon.url2} key={icon.name} rel='nofollow'>
							<Box
								component='img'
								src={icon.url}
								alt={icon.name}
								sx={{
									width: { xs: '18px', sm: '22px' },
									height: { xs: '18px', sm: '22px' },
									display: 'block',
								}}
							/>
						</Box>
					))}
				</Box>
			</Toolbar>
		</AppBar>
	)
}
