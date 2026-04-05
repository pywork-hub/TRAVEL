import '@/assets/styles/global.scss'
import { BRAND_NAME, EMAIL, WEBSITE_URL } from '@/base/global/global.base'
import Provider from '@/providers/Provider'
import type { Metadata } from 'next'
import { unstable_noStore as noStore } from 'next/cache'
import { Montserrat } from 'next/font/google'
import type { PropsWithChildren } from 'react'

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

	return (
		<html lang="ru">
			<body className={montserrat.variable}>
				<Provider>{children}</Provider>
			</body>
		</html>
	)
}
