import Container from '@/components/common/container/Container'
import Features from '@/components/elements/features/Features'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'
import type { FC } from 'react'
import styles from './PropertyFeatures.module.scss'

const PropertyFeatures: FC<ICurrentProperty> = ({ className, property }) => {
	return (
		<section className={className}>
			<Container>
				<div className={styles.box}>
					<Features
						featureKey="property_features_item_id"
						features={property.features}
					/>
				</div>
			</Container>
		</section>
	)
}

export default PropertyFeatures
