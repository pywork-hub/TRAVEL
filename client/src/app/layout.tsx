import '@/assets/styles/global.scss'
import { BRAND_NAME, EMAIL, WEBSITE_URL } from '@/base/global/global.base'
import Footer from '@/components/layout/footer/Footer'
import Header from '@/components/layout/header/Header'
import Provider from '@/providers/Provider'
import { Cookie } from '@/shared/enums/cookie/cookie.enum'
import type { Metadata } from 'next'
import { unstable_noStore as noStore } from 'next/cache'
import { Montserrat } from 'next/font/google'
import { cookies as NextCookies } from 'next/headers'
import Script from 'next/script'
import { PropsWithChildren } from 'react'

const montserrat = Montserrat({
	weight: ['400', '500', '600', '700'],
	display: 'swap',
	subsets: ['latin'],
	variable: '--font-montserrat',
	fallback: ['Helvetica', 'Arial'],
})

export const metadata: Metadata = {
	title: BRAND_NAME,
	metadataBase: new URL(WEBSITE_URL),
	openGraph: {
		siteName: BRAND_NAME,
		emails: EMAIL,
		type: 'website',
		locale: 'ru_RU',
	},
	authors: [{ name: BRAND_NAME, url: WEBSITE_URL }],
	applicationName: BRAND_NAME,
}

export default async function RootLayout({ children }: PropsWithChildren) {
	noStore()

	const cookies = await NextCookies()

	return (
		<html lang="ru">
			<body className={montserrat.variable}>
				<Provider isAuthenticated={cookies.has(Cookie.REFRESH_TOKEN)}>
					<Header />
					<main>{children}</main>
					<Footer />
					<div id="portal" />
				</Provider>
				<Script
					strategy="afterInteractive"
					src={`https://api-maps.yandex.ru/2.1/?apikey=${process.env.YANDEX_TOKEN}&lang=ru_RU`}
				/>
			</body>
		</html>
	)
}
