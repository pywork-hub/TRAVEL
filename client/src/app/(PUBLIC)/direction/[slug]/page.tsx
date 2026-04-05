import NotFoundPage from '@/app/not-found'
import Direction from '@/components/screens/PUBLIC/direction/Direction'
import { useCurrentDirection } from '@/hooks/api/directus/direction/useCurrentDirection.hook'
import { useCurrentDirectionSeo } from '@/hooks/api/directus/seo/useCurrentDirectionSeo.hook'
import type {
	IDirectionParams,
	ISlugParams,
} from '@/shared/interfaces/common/param/param.interface'

export async function generateMetadata({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return

	const { seo } = await useCurrentDirectionSeo({ slug })

	return seo
}

export default async function DirectionPage({
	params,
	searchParams,
}: IDirectionParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	const {
		direction,
		categories,
		features,
		reviews,
		pricesIds,
		count,
		reviewsCount,
	} = await useCurrentDirection({
		slug,
		searchParams: await searchParams,
	})

	if (!direction) return <NotFoundPage />

	return (
		<Direction
			direction={direction}
			categories={categories}
			reviews={reviews}
			features={features}
			pricesIds={pricesIds}
			count={count}
			reviewsCount={reviewsCount}
		/>
	)
}
