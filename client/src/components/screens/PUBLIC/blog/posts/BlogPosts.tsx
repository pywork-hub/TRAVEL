'use client'

import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import BlogPost from '@/components/parts/blog-post/BlogPost'
import { usePosts } from '@/hooks/api/directus/post/usePosts.hook'
import type { IBlogPosts } from '@/shared/interfaces/components/screens/blog/blog.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './BlogPosts.module.scss'

const BlogPosts: FC<IBlogPosts> = ({ posts, count }) => {
	const { catalog, isLoading, getMore } = usePosts({
		posts,
		count,
	})

	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				{catalog.count > 0 && (
					<>
						<ul className={styles.posts}>
							{catalog.posts.map((post, index) => {
								const size = index === 0 ? 'lg' : index === 1 ? 'sm' : 'md'

								return (
									<BlogPost
										key={index}
										className={formatClassName([styles.post, styles[size]])}
										post={post}
										size={size}
									/>
								)
							})}
						</ul>
						{catalog.count > catalog.posts.length &&
							(isLoading ? (
								<div className={styles.more} onClick={getMore}>
									<Loader className={styles.loader} />
								</div>
							) : (
								<button className={styles.more} onClick={getMore}>
									<ListPlusIcon />
									<span>Загрузить еще</span>
								</button>
							))}
					</>
				)}
			</Container>
		</section>
	)
}

export default BlogPosts
