import Container from '@/components/common/container/Container'
import Features from '@/components/elements/features/Features'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import type { FC } from 'react'
import styles from './HomeFeatures.module.scss'

const HomeFeatures: FC<IHomePage> = ({ className, page }) => {
	return (
		<section className={className}>
			<Container className={styles.wrapper}>
				<div className={styles.box}>
					<Features
						featureKey="property_features_item_id"
						features={page.features}
					/>
				</div>
			</Container>
		</section>
	)
}

export default HomeFeatures
