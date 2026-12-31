import { createTheme } from '@mui/material/styles'

const baseTheme = createTheme()

const theme = createTheme({
	palette: {
		mode: 'dark',
		background: {
			default: '#000000',
			paper: '#1A1A1A',
		},
		text: {
			primary: '#FFFFFF',
		},
	},
	typography: {
		h1: {
			color: '#FFF',
			fontSize: '2.0rem',
			[baseTheme.breakpoints.up('sm')]: {
				fontSize: '2.5rem',
			},
			[baseTheme.breakpoints.up('md')]: {
				fontSize: '3.0rem',
			},
		},
		h2: {
			color: '#FFF',
			fontSize: '1.5rem',
			[baseTheme.breakpoints.up('sm')]: {
				fontSize: '2.0rem',
			},
			[baseTheme.breakpoints.up('md')]: {
				fontSize: '2.5rem',
			},
		},
		h3: {
			color: '#FFF',
			fontSize: '1.2rem',
			[baseTheme.breakpoints.up('sm')]: {
				fontSize: '1.5rem',
			},
			[baseTheme.breakpoints.up('md')]: {
				fontSize: '2.0rem',
			},
		},
		body1: {
			color: '#FFF',
			fontSize: '1rem',
			[baseTheme.breakpoints.up('sm')]: {
				fontSize: '1.1rem',
			},
			[baseTheme.breakpoints.up('md')]: {
				fontSize: '1.2rem',
			},
		},
		body2: {
			color: '#FFF',
			fontSize: '1rem',
			[baseTheme.breakpoints.up('sm')]: {
				fontSize: '1.1rem',
			},
			[baseTheme.breakpoints.up('md')]: {
				fontSize: '1.2rem',
			},
		},
	},
	components: {
		MuiLink: {
			styleOverrides: {
				root: {
					color: '#99CCFF',
				},
			},
		},
	},
})

export default theme
