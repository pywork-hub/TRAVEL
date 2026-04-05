import NotFoundPage from '@/app/not-found'
import Blog from '@/components/screens/PUBLIC/blog/Blog'
import { useBlogPage } from '@/hooks/api/directus/page/useBlogPage.hook'
import { useBlogPageSeo } from '@/hooks/api/directus/seo/useBlogPageSeo.hook'

export async function generateMetadata() {
	const { seo } = await useBlogPageSeo()

	return seo
}

export default async function BlogPage() {
	const { page } = await useBlogPage()

	if (!page) return <NotFoundPage />

	return <Blog page={page} />
}
