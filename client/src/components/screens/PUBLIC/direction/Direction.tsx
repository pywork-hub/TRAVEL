import { PUBLIC_ROUTE } from '@/base/route/route.base'
import SeoBlock from '@/components/templates/seo-block/SeoBlock'
import Slider from '@/components/templates/slider/Slider'
import type { ICurrentDirections } from '@/shared/interfaces/components/screens/direction/direction.interface'
import type { FC } from 'react'
import DirectionAbout from './about/DirectionAbout'
import DirectionCatalog from './catalog/DirectionCatalog'
import DirectionCategories from './categories/DirectionCategories'
import styles from './Direction.module.scss'

const Direction: FC<ICurrentDirections> = ({
	direction,
	categories,
	features,
	reviews,
	reviewsCount,
	pricesIds,
	count,
}) => {
	return (
		<>
			<DirectionAbout direction={direction} />
			<DirectionCategories
				className={styles.section}
				direction={direction}
				categories={categories}
			/>
			<DirectionCatalog
				className={styles.section}
				direction={direction}
				features={features}
				pricesIds={pricesIds}
				count={count}
			/>
			{reviews.length > 0 && (
				<Slider
					className={styles.section}
					headingClassName={styles.heading}
					itemClassName={styles.review}
					slider={{
						heading: 'Последние отзывы об отдыхе в Сухуме',
						reviews: reviews,
						reviews_func: {
							count: reviewsCount,
						},
					}}
					button={{
						label: 'Посмотреть все отзывы',
						href: PUBLIC_ROUTE.REVIEWS,
					}}
				/>
			)}
			{direction.posts.length > 0 && (
				<Slider
					className={styles.section}
					headingClassName={styles.heading}
					slider={{
						heading: 'Блог об отдыхе в Сухуме',
						posts: direction.posts,
						posts_func: direction.posts_func,
					}}
					button={{
						label: 'Смотреть больше',
						href: PUBLIC_ROUTE.BLOG.EXPLORE,
					}}
				/>
			)}
			{direction.seo_block && (
				<SeoBlock className={styles.section} block={direction.seo_block} />
			)}
		</>
	)
}

export default Direction
