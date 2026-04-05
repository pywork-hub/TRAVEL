'use client'

import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import CatalogProperty from '@/components/parts/catalog-property/CatalogProperty'
import DirectionFilters from '@/components/templates/filters/direction/DirectionFilters'
import { useProperties } from '@/hooks/api/directus/property/useProperties.hook'
import type { ICurrentDirectionsCatalog } from '@/shared/interfaces/components/screens/direction/direction.interface'
import { useUserStore } from '@/store/user/user.store'
import { type FC } from 'react'
import styles from './DirectionCatalog.module.scss'

const DirectionCatalog: FC<ICurrentDirectionsCatalog> = ({
	className,
	direction,
	features,
	pricesIds,
	count,
}) => {
	const { query, setQuery, catalog, isLoading, getMore } = useProperties({
		direction,
		pricesIds,
		count,
	})

	const { user, setUser, isExist } = useUserStore()

	return (
		<section className={className}>
			<Container className={styles.wrapper}>
				<h2 className={styles.heading}>
					Где остановиться в "{direction.short_heading}"
				</h2>
				<div className={styles.catalog}>
					<DirectionFilters
						features={features}
						query={query}
						setQuery={setQuery}
					/>
					<div className={styles.box}>
						{catalog.count > 0 ? (
							<ul className={styles.properties}>
								{catalog.properties.map((property, index) => (
									<CatalogProperty
										key={index}
										className={styles.property}
										property={property}
										price={property.prices[0].price}
										user={user}
										setUser={setUser}
										isExist={isExist}
									/>
								))}
							</ul>
						) : (
							<p className={styles.empty}>Ничего не найдено</p>
						)}
						{catalog.count > catalog.properties.length &&
							(isLoading ? (
								<div className={styles.more} onClick={getMore}>
									<Loader className={styles.loader} />
								</div>
							) : (
								<button className={styles.more} onClick={getMore}>
									<ListPlusIcon />
									<span>Загрузить еще</span>
								</button>
							))}
					</div>
				</div>
			</Container>
		</section>
	)
}

export default DirectionCatalog
