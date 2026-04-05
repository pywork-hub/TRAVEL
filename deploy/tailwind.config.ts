import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

export default {
	darkMode: ['class'],
	content: ['./src/components/**/*.tsx', './src/app/**/*.tsx'],
	theme: {
		fontFamily: {
			montserrat: ['var(--font-montserrat), sans-serif'],
		},
		lineHeight: {
			none: '1',
			sm: '1.3',
			md: '1.6',
			lg: '1.8',
			xl: '2.1',
		},
		zIndex: {
			'0': '0',
			'1': '1',
			'2': '2',
		},
		keyframes: {
			fade: {
				from: {
					opacity: '0',
				},
				to: {
					opacity: '1',
				},
			},
			spin: {
				from: {
					transform: 'rotate(0deg)',
				},
				to: {
					transform: 'rotate(-1turn)',
				},
			},
		},
		animation: {
			fade: 'fade 300ms ease-in-out forwards',
			spin: 'spin 1.1s linear infinite',
		},
		extend: {
			colors: {
				transparent: 'transparent',
				black: '#000000',
				white: '#ffffff',
				blue: '#326bff',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				chart: {
					1: 'hsl(var(--chart-1))',
					2: 'hsl(var(--chart-2))',
					3: 'hsl(var(--chart-3))',
					4: 'hsl(var(--chart-4))',
					5: 'hsl(var(--chart-5))',
				},
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)',
			},
			transitionTimingFunction: {
				DEFAULT: 'ease-out',
			},
			transitionDuration: {
				DEFAULT: '250ms',
			},
		},
	},
	plugins: [
		plugin(
			({
				addComponents,
				theme,
				addUtilities,
			}: {
				addUtilities: Function
				addComponents: Function
				theme: Function
			}) => {
				addComponents({
					'.btn-blue': {
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						backgroundColor: '#326bff',
						color: '#fff',
						transition: 'background-color 250ms ease-out',

						'&:hover': {
							backgroundColor: '#2861f2',
						},
					},
				})

				addUtilities({
					'.outline-to-left': {
						position: 'relative',
						backgroundColor: '#fff',

						'&::before': {
							content: '""',
							position: 'absolute',
							inset: 0,
							borderRadius: 'inherit',
							padding: '2px',
							background: 'linear-gradient(to left, #326bff, #ffffff)',
							WebkitMask:
								'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
							WebkitMaskComposite: 'destination-out',
							maskComposite: 'exclude',
							pointerEvents: 'none',
						},
					},

					'.outline-to-right': {
						position: 'relative',
						backgroundColor: '#fff',

						'&::before': {
							content: '""',
							position: 'absolute',
							inset: 0,
							borderRadius: '9999px',
							padding: '2px',
							background: 'linear-gradient(to right, #326bff, #ffffff)',
							WebkitMask:
								'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
							WebkitMaskComposite: 'destination-out',
							maskComposite: 'exclude',
							pointerEvents: 'none',
						},
					},

					'.image-like-bg': {
						position: 'absolute',
						top: '0',
						bottom: '0',
						left: '0',
						right: '0',
						width: '100%',
						height: '100%',
						objectPosition: 'center',
						objectFit: 'cover',
						pointerEvents: 'none',
					},

					'.text-ellipsis': {
						maxWidth: '100%',
						display: 'block',
						overflow: 'hidden',
						whiteSpace: 'nowrap',
					},
				})
			}
		),
	],
} satisfies Config
