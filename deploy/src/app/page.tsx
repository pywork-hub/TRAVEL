import Home from '@/components/screens/PUBLIC/home/Home'
import { useHomePage } from '@/hooks/api/directus/page/useHomePage.hook'
import { useHomePageSeo } from '@/hooks/api/directus/seo/useHomePageSeo.hook'
import NotFoundPage from './not-found'

export async function generateMetadata() {
	const { seo } = await useHomePageSeo()

	return seo
}

export default async function HomePage() {
	const { subdomain, page } = await useHomePage()

	if (!subdomain || !page) return <NotFoundPage />

	return <Home subdomain={subdomain} page={page} />
}
