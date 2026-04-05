import NotFoundPage from '@/app/not-found'
import Property from '@/components/screens/PUBLIC/property/Property'
import { useCurrentProperty } from '@/hooks/api/directus/property/useCurrentProperty.hook'
import { useDirectionProperties } from '@/hooks/api/directus/property/useDirectionProperties.hook'
import { useCurrentPropertySeo } from '@/hooks/api/directus/seo/useCurrentPropertySeo.hook'
import type { ISlugParams } from '@/shared/interfaces/common/param/param.interface'

export async function generateMetadata({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return

	const { seo } = await useCurrentPropertySeo({ slug })

	return seo
}

export default async function PropertyPage({ params }: ISlugParams) {
	const { slug } = await params

	if (!slug) return <NotFoundPage />

	const { property, categories, reviewsCount } = await useCurrentProperty({
		slug,
	})

	if (!property) return <NotFoundPage />

	const { direction } = await useDirectionProperties({ property })

	return (
		<Property
			property={property}
			categories={categories}
			direction={direction}
			reviewsCount={reviewsCount}
		/>
	)
}
