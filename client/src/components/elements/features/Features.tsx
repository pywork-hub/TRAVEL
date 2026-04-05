import type { IFeatures } from '@/shared/interfaces/components/elements/features/features.interface'
import { formatFeatures } from '@/utils/formats/features/format-features.util'
import type { FC } from 'react'
import styles from './Features.module.scss'

const Features: FC<IFeatures> = ({ featureKey, features }) => {
	return (
		<ul className={styles.features}>
			{formatFeatures({ featureKey, features }).features.map(
				({ heading, items }, index) => (
					<li key={index} className={styles.feature}>
						<h4 className={styles.heading}>{heading}</h4>
						<ul className={styles.items}>
							{items.map((item, index) => (
								<li key={index} className={styles.item}>
									<div
										className={styles.icon}
										dangerouslySetInnerHTML={{
											__html: item.icon,
										}}
									/>
									<span>{item.name}</span>
								</li>
							))}
						</ul>
					</li>
				)
			)}
		</ul>
	)
}

export default Features
