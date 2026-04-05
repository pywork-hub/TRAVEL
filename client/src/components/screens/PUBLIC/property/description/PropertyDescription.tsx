import { INTERNAL_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'
import type { FC } from 'react'
import styles from './PropertyDescription.module.scss'

const PropertyDescription: FC<ICurrentProperty> = ({ className, property }) => {
	return (
		<section
			id={INTERNAL_ROUTE.CURRENT_PROPERTY.DESCRIPTION}
			className={className}
		>
			<Container className={styles.wrapper}>
				<div className={styles.box}>
					<h3 className={styles.heading}>Описание</h3>
					<div
						className={styles.description}
						dangerouslySetInnerHTML={{ __html: property.description }}
					/>
				</div>
			</Container>
		</section>
	)
}

export default PropertyDescription
