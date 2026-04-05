import Container from '@/components/common/container/Container'
import Category from '@/components/parts/category/Category'
import type { ICurrentDirectionsCategories } from '@/shared/interfaces/components/screens/direction/direction.interface'
import type { FC } from 'react'
import styles from './DirectionCategories.module.scss'

const DirectionCategories: FC<ICurrentDirectionsCategories> = ({
	className,
	direction,
	categories,
}) => {
	return (
		<section className={className}>
			<Container className={styles.wrapper}>
				<h2 className={styles.heading}>
					Снять жилье в "{direction.short_heading}"
				</h2>
				<ul className={styles.categories}>
					{categories.map((category, index) => (
						<Category
							key={index}
							className={styles.category}
							category={category}
						/>
					))}
				</ul>
			</Container>
		</section>
	)
}

export default DirectionCategories
