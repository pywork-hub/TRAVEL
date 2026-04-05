import NotFoundPage from '@/app/not-found'
import Post from '@/components/screens/PUBLIC/post/Post'
import { useCurrentPost } from '@/hooks/api/directus/post/useCurrentPost.hook'
import { useCurrentPostSeo } from '@/hooks/api/directus/seo/useCurrentPostSeo.hook'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'

export async function generateMetadata({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return

	const { seo } = await useCurrentPostSeo({ slug })

	return seo
}

export default async function BlogPostPage({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	const { post, relations } = await useCurrentPost({ slug })

	if (!post) return <NotFoundPage />

	return <Post post={post} relations={relations} />
}
