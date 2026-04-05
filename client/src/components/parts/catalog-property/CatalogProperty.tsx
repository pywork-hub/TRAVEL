import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import Favorite from '@/components/elements/favorite/Favorite'
import Rating from '@/components/elements/rating/Rating'
import SliderArrows from '@/components/elements/slider/arrows/SliderArrows'
import Slider from '@/components/elements/slider/Slider'
import HeartIcon from '@/components/icons/other/HeartIcon'
import MapPinnedIcon from '@/components/icons/other/MapPinnedIcon'
import { useSlider } from '@/hooks/components/elements/slider/useSlider.hook'
import type { ICatalogProperty } from '@/shared/interfaces/components/parts/catalog-property/catalog-property.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './CatalogProperty.module.scss'

const CatalogProperty: FC<ICatalogProperty> = ({
	className,
	user,
	setUser,
	isExist,
	property,
	price,
}) => {
	const { ref, step, goTo, ...slider } = useSlider({
		count: property.files.length,
		perPage: 1,
		gap: 0,
	})

	return (
		<li className={formatClassName([styles.property, className])}>
			<div className={styles.media}>
				<div className={styles.gallery}>
					<div className={styles.count}>{property.files_func.count} фото</div>
					<SliderArrows
						prevClassName={styles.prev}
						nextClassName={styles.next}
						{...slider}
					/>
					<ul className={styles.dots}>
						{property.files.map((_, index) => (
							<li key={index}>
								<button
									className={formatClassName([
										styles.dot,
										step === index && styles.active,
									])}
									onClick={() => goTo(index)}
								/>
							</li>
						))}
					</ul>
				</div>
				<Slider ref={ref} className={styles.files}>
					{property.files.map(({ directus_files_id }, index) => (
						<li key={index} className={styles.file}>
							<Image
								{...formatFile(directus_files_id, {
									width: 1000,
									height: 760,
								})}
								decoding="async"
								loading="lazy"
							/>
						</li>
					))}
				</Slider>
			</div>
			<div className={styles.details}>
				<div className={styles.info}>
					<div className={styles.head}>
						<h5 className={styles.name}>
							{property.category.name_singular} "{property.name}"
						</h5>
						<div className={styles.location}>
							<MapPinnedIcon />
							<p>{property.location.full_address}</p>
						</div>
					</div>
					<ul className={styles.features}>
						{property.features.map(({ property_features_item_id }, index) => (
							<li key={index} className={styles.feature}>
								<div
									className={styles.icon}
									dangerouslySetInnerHTML={{
										__html: property_features_item_id.icon,
									}}
								/>
								<span>{property_features_item_id.name}</span>
							</li>
						))}
					</ul>
				</div>
				<div className={styles.box}>
					{user && (
						<Favorite
							className={formatClassName([
								styles.favorite,
								isExist(+property.id) && styles.exist,
							])}
							loaderClassName={styles.loader}
							propertyId={+property.id}
							user={user}
							setUser={setUser}
						>
							<HeartIcon />
						</Favorite>
					)}
					<Rating
						className={styles.average}
						itemClassName={styles.rating}
						rating={property.average_rating}
					/>
				</div>
			</div>
			<div className={styles.action}>
				<div className={styles.price}>
					<span className={styles.amount}>{`от ${formatPrice(price)}`}</span>
					<span className={styles.label}>за 1 ночь</span>
				</div>
				<Link
					className={styles.button}
					href={PUBLIC_ROUTE.PROPERTY(property.slug)}
				>
					Подробнее
				</Link>
			</div>
		</li>
	)
}

export default CatalogProperty
