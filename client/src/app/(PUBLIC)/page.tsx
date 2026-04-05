import { useHomePage } from '@/hooks/api/directus/page/useHomePage.hook'
import { useHomePageSeo } from '@/hooks/api/directus/seo/useHomePageSeo.hook'
import NotFoundPage from '../not-found'
import Home from '@/components/screens/PUBLIC/home/Home'

export async function generateMetadata() {
	const { seo } = await useHomePageSeo()

	return seo
}

export default async function HomePage() {
	const { page } = await useHomePage()

	if (!page) return <NotFoundPage />

	// return ''
	return <Home page={page} />
}
