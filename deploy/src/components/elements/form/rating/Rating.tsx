import StarIcon from '@/components/icons/other/StarIcon'
import type { IRating } from '@/shared/interfaces/components/elements/form/rating/rating.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from '../Form.module.scss'

const Rating: FC<IRating> = ({
	className,
	listClassName,
	buttonClassName,
	buttonActiveClassName,
	label,
	error,
	value,
	onChange,
}) => {
	return (
		<div className={formatClassName([styles.field, className])}>
			{label && <label className={styles.label}>{label}</label>}
			{error && <span className={styles.error}>{error.message}</span>}
			<ul className={listClassName}>
				{Array.from({ length: 5 }).map((_, index) => {
					const number = index + 1

					return (
						<li key={index}>
							<button
								type="button"
								className={formatClassName([
									buttonClassName,
									value ? number <= value && buttonActiveClassName : '',
								])}
								onClick={() => onChange!(number)}
							>
								<StarIcon />
							</button>
						</li>
					)
				})}
			</ul>
		</div>
	)
}

export default Rating
