import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Breadcrumb from '@/components/elements/breadcrumb/Breadcrumb'
import type { IRubric } from '@/shared/interfaces/api/directus/rubric/rubric.interface'
import type { FC } from 'react'
import styles from './BlogBreadcrumb.module.scss'

const BlogBreadcrumb: FC<IRubric> = ({ rubric }) => {
	return (
		<section className={styles.section}>
			<Container>
				<Breadcrumb
					items={[
						{
							label: 'Блог',
							href: PUBLIC_ROUTE.BLOG.EXPLORE,
						},
						...(rubric
							? [
									{
										label: rubric.name,
										href: PUBLIC_ROUTE.BLOG.RUBRIC(rubric.slug),
									},
							  ]
							: []),
					]}
				/>
			</Container>
		</section>
	)
}

export default BlogBreadcrumb
