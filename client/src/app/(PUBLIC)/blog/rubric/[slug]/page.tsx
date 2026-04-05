import NotFoundPage from '@/app/not-found'
import Blog from '@/components/screens/PUBLIC/blog/Blog'
import { useCurrentRubric } from '@/hooks/api/directus/rubric/useCurrentRubric.hook'
import { useCurrentRubricSeo } from '@/hooks/api/directus/seo/useCurrentRubricSeo.hook'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'

export async function generateMetadata({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return

	const { seo } = await useCurrentRubricSeo({ slug })

	return seo
}

export default async function BlogRubricPage({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	const { rubric, rubrics } = await useCurrentRubric({ slug })

	if (!rubric) return <NotFoundPage />

	return (
		<Blog
			page={{
				posts: rubric.posts,
				allPosts: rubric.allPosts,
				rubrics: rubrics,
			}}
			rubric={{
				name: rubric.name,
				slug: rubric.slug,
			}}
		/>
	)
}
