import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Breadcrumb from '@/components/elements/breadcrumb/Breadcrumb'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'
import type { FC } from 'react'
import styles from './PropertyBreadcrumb.module.scss'

const PropertyBreadcrumb: FC<ICurrentProperty> = ({ property }) => {
	return (
		<section className={styles.section}>
			<Container>
				<Breadcrumb
					items={[
						{
							label: property.direction.short_heading,
							href: PUBLIC_ROUTE.DIRECTION(property.direction.slug),
						},
						{
							label: property.category.name_plural,
							href: PUBLIC_ROUTE.CATEGORY(property.category.slug),
						},
					]}
				/>
			</Container>
		</section>
	)
}

export default PropertyBreadcrumb
