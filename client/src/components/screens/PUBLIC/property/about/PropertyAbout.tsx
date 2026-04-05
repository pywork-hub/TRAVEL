'use client'

import { CURRENT_PROPERTY_BASE } from '@/base/content/property/current-property.base'
import { EXTERNAL_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Favorite from '@/components/elements/favorite/Favorite'
import Share from '@/components/elements/share/Share'
import CircleBigCheckIcon from '@/components/icons/other/CircleBigCheckIcon'
import HeartMinusIcon from '@/components/icons/other/HeartMinusIcon'
import HeartPlusIcon from '@/components/icons/other/HeartPlusIcon'
import ShareIcon from '@/components/icons/other/ShareIcon'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'
import { useUserStore } from '@/store/user/user.store'
import { formatDate } from '@/utils/formats/date/format-date.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './PropertyAbout.module.scss'

const PropertyAbout: FC<ICurrentProperty> = ({ className, property }) => {
	const { user, setUser, isExist } = useUserStore()

	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				<div className={styles.box}>
					<div className={styles.top}>
						<div className={styles.info}>
							<div className={styles.head}>
								<h1 className={styles.heading}>
									{property.category.name_singular} «{property.name}»
								</h1>
								<div className={styles.badge}>
									<CircleBigCheckIcon />
									<span>Объект проверен</span>
								</div>
							</div>
							<div className={styles.location}>
								<p className={styles.address}>
									{property.location.full_address}
								</p>
								<Link
									className={styles.open}
									href={EXTERNAL_ROUTE.MAP.YANDEX(
										property.location.lat,
										property.location.lng
									)}
								>
									Показать на карте
								</Link>
							</div>
						</div>
						<div className={styles.terms}>
							<div className={styles.updated}>
								Обновлено {formatDate(property.updated_at_func)}
							</div>
							<div className={styles.number}>Объект №{property.id}</div>
						</div>
					</div>
					<div className={styles.bottom}>
						<ul className={styles.tabs}>
							{CURRENT_PROPERTY_BASE.menu.map((item, index) => (
								<li className={styles.tab} key={index}>
									<Link className={styles.link} href={item.href}>
										<item.icon />
										<span>{item.label}</span>
									</Link>
								</li>
							))}
						</ul>
						<div className={styles.buttons}>
							<Share className={styles.share}>
								<ShareIcon />
							</Share>
							{user && (
								<Favorite
									className={styles.favorite}
									loaderClassName={styles.loader}
									propertyId={+property.id}
									user={user}
									setUser={setUser}
								>
									{isExist(+property.id) ? (
										<>
											<HeartMinusIcon />
											<span>Убрать из избранного</span>
										</>
									) : (
										<>
											<HeartPlusIcon />
											<span>В избранное</span>
										</>
									)}
								</Favorite>
							)}
						</div>
					</div>
				</div>
			</Container>
		</section>
	)
}

export default PropertyAbout
