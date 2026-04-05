import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import type { ICategoriesLinks } from '@/shared/interfaces/api/directus/category/category.interface'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './PropertyCategories.module.scss'

const PropertyCategories: FC<ICategoriesLinks> = ({ categories }) => {
	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				<h3 className={styles.heading}>Подобрать жилье по категории</h3>
				<ul className={styles.list}>
					{categories.map((category, index) => (
						<li key={index} className={styles.item}>
							<Link
								className={styles.link}
								href={PUBLIC_ROUTE.CATEGORY(category.slug)}
							>
								{category.name_plural}
							</Link>
						</li>
					))}
				</ul>
			</Container>
		</section>
	)
}

export default PropertyCategories
