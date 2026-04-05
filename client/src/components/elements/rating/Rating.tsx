import type { IRating } from '@/shared/interfaces/components/elements/rating/rating.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Rating.module.scss'

const Rating: FC<IRating> = ({ className, itemClassName, rating }) => {
	return (
		<div className={formatClassName([styles.rating, className])}>
			<span className={styles.average}>
				{rating > 0 ? rating.toFixed(1) : 0}
			</span>
			<ul className={styles.items}>
				{Array.from({ length: 5 }).map((_, index) => {
					const totalStars = 5
					const starValue = totalStars - index
					let height = 0

					if (rating >= starValue) {
						height = 100
					} else if (rating + 1 > starValue) {
						height = (rating - (starValue - 1)) * 100
					} else {
						height = 0
					}

					return (
						<li
							key={index}
							className={formatClassName([styles.item, itemClassName])}
						>
							<span
								style={{
									height: height > 0 ? `calc(${height}% + 2px)` : `${height}%`,
								}}
							/>
						</li>
					)
				})}
			</ul>
		</div>
	)
}

export default Rating
