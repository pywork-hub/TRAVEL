'use client'

import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import Property from '@/components/parts/property/Property'
import { useFavoriteProperties } from '@/hooks/api/server/property/useFavoriteProperties.hook'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Favorites.module.scss'

const Favorites: FC = () => {
	const { isLoading, properties } = useFavoriteProperties()

	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				<h1 className={styles.heading}>Избранное</h1>
				{isLoading ? (
					<div className={styles.loader}>
						<Loader />
					</div>
				) : properties.length > 0 ? (
					<ul className={styles.properties}>
						{properties.map((property, index) => (
							<Property
								key={index}
								className={formatClassName([styles.item, styles.property])}
								property={property}
								price={property.prices[0].price}
							/>
						))}
					</ul>
				) : (
					<p className={styles.empty}>У вас пока нет избранных объектов</p>
				)}
			</Container>
		</section>
	)
}

export default Favorites
