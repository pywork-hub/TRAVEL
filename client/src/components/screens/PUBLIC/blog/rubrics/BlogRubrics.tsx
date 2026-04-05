import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import type { IBlogRubrics } from '@/shared/interfaces/components/screens/blog/blog.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './BlogRubrics.module.scss'

const BlogRubrics: FC<IBlogRubrics> = ({ rubrics, rubric }) => {
	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				<h1 className={styles.heading}>Всё об отдыхе в Абхазии</h1>
				<ul className={styles.rubrics}>
					<li>
						<Link
							className={formatClassName([
								styles.rubric,
								!rubric && styles.current,
							])}
							href={PUBLIC_ROUTE.BLOG.EXPLORE}
						>
							Все рубрики
						</Link>
					</li>
					{rubrics.map(({ name, slug }, index) => (
						<li key={index}>
							<Link
								className={formatClassName([
									styles.rubric,
									slug === rubric?.slug && styles.current,
								])}
								href={PUBLIC_ROUTE.BLOG.RUBRIC(slug)}
							>
								{name}
							</Link>
						</li>
					))}
				</ul>
			</Container>
		</section>
	)
}

export default BlogRubrics
