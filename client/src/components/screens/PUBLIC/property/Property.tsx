'use client'

import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Slider from '@/components/templates/slider/Slider'
import { useCreateView } from '@/hooks/api/directus/view/useCreateView.hook'
import type { ICurrentProperty } from '@/shared/interfaces/components/screens/property/property.interface'
import type { FC } from 'react'
import PropertyAbout from './about/PropertyAbout'
import PropertyBreadcrumb from './breadcrumb/PropertyBreadcrumb'
import PropertyCatalog from './catalog/PropertyCatalog'
import PropertyCategories from './categories/PropertyCategories'
import PropertyDescription from './description/PropertyDescription'
import PropertyFaq from './faq/PropertyFaq'
import PropertyFeatures from './features/PropertyFeatures'
import PropertyGallery from './gallery/PropertyGallery'
import PropertyPrices from './prices/PropertyPrices'
import styles from './Property.module.scss'
import PropertyReviews from './reviews/PropertyReviews'
import PropertyRules from './rules/PropertyRules'

const Property: FC<ICurrentProperty> = ({
	property,
	categories,
	direction,
	reviewsCount,
}) => {
	useCreateView({ id: +property.id })

	return (
		<>
			<PropertyBreadcrumb property={property} />
			<PropertyAbout property={property} />
			<PropertyGallery className={styles.section} property={property} />
			<PropertyCatalog className={styles.section} property={property} />
			<PropertyPrices className={styles.section} property={property} />
			<PropertyDescription className={styles.section} property={property} />
			<PropertyFeatures className={styles.section} property={property} />
			<PropertyRules className={styles.section} property={property} />
			<PropertyReviews
				className={styles.section}
				property={property}
				reviewsCount={reviewsCount}
			/>
			<PropertyFaq className={styles.section} property={property} />
			{direction.properties.length > 0 && (
				<Slider
					className={styles.related}
					headClassName={styles.head}
					headingClassName={styles.heading}
					slider={{
						heading: 'Похожие объекты',
						properties: direction.properties.map((property) => ({
							properties_id: property,
						})),
						properties_func: {
							count: direction.allProperties.length,
						},
					}}
					button={{
						label: `Смотреть еще ${direction.allProperties.length} варианта`,
						href: PUBLIC_ROUTE.DIRECTION(direction.slug),
					}}
				/>
			)}
			<PropertyCategories categories={categories} />
		</>
	)
}

export default Property
