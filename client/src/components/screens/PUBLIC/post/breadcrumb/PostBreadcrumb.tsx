import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Breadcrumb from '@/components/elements/breadcrumb/Breadcrumb'
import type { ICurrentPost } from '@/shared/interfaces/api/directus/post/post.interface'
import type { FC } from 'react'
import styles from './PostBreadcrumb.module.scss'

const PostBreadcrumb: FC<ICurrentPost> = ({ post }) => {
	return (
		<section className={styles.section}>
			<Container>
				<Breadcrumb
					items={[
						{
							label: 'Блог',
							href: PUBLIC_ROUTE.BLOG.EXPLORE,
						},
						{
							label: post.short_name,
							href: PUBLIC_ROUTE.BLOG.POST(post.slug),
						},
					]}
				/>
			</Container>
		</section>
	)
}

export default PostBreadcrumb
