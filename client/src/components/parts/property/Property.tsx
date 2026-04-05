import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import Rating from '@/components/elements/rating/Rating'
import CircleBigCheckIcon from '@/components/icons/other/CircleBigCheckIcon'
import ClockFadingIcon from '@/components/icons/other/ClockFadingIcon'
import MapPinnedIcon from '@/components/icons/other/MapPinnedIcon'
import WalletIcon from '@/components/icons/other/WalletIcon'
import type { IProperty } from '@/shared/interfaces/components/parts/property/property.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Property.module.scss'

const Property: FC<IProperty> = ({ className, property, price }) => {
	return (
		<li className={formatClassName([styles.property, className])}>
			<Link className={styles.link} href={PUBLIC_ROUTE.PROPERTY(property.slug)}>
				<ul className={styles.badges}>
					<li className={styles.badge}>
						<ClockFadingIcon />
						<p>Быстрое бронирование</p>
					</li>
					<li className={styles.badge}>
						<CircleBigCheckIcon />
						<p>Объект проверен</p>
					</li>
				</ul>
				<Image
					{...formatFile(property.poster, {
						width: 500,
						height: 580,
					})}
					decoding="async"
					loading="lazy"
				/>
				<div className={styles.box}>
					<div className={styles.info}>
						<div className={styles.location}>
							<MapPinnedIcon />
							<p>{property.location.city}</p>
						</div>
						<h4 className={styles.name}>
							{property.category.name_singular} "{property.name}"
						</h4>
						<div className={styles.price}>
							<WalletIcon />
							<span className={styles.label}>От</span>
							<span className={styles.amount}>{formatPrice(price)}</span>
							<span>•</span>
							<span className={styles.day}>1 ночь</span>
						</div>
					</div>
					<Rating
						itemClassName={styles.rating}
						rating={property.average_rating || 0}
					/>
				</div>
			</Link>
		</li>
	)
}

export default Property
