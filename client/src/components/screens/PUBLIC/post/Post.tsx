import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Slider from '@/components/templates/slider/Slider'
import type { ICurrentPost } from '@/shared/interfaces/api/directus/post/post.interface'
import type { FC } from 'react'
import PostBreadcrumb from './breadcrumb/PostBreadcrumb'
import PostContent from './content/PostContent'
import styles from './Post.module.scss'

const Post: FC<ICurrentPost> = ({ post, relations }) => {
	return (
		<>
			<PostBreadcrumb post={post} />
			<PostContent post={post} relations={relations} />
			{post.rubric_id.posts.length > 0 && (
				<Slider
					className={styles.section}
					headingClassName={styles.heading}
					slider={{
						heading: 'Может быть интересно',
						blog_posts: post.rubric_id.posts,
						blog_posts_func: {
							count: post.rubric_id.allPosts.length,
						},
					}}
					button={{
						label: 'Смотреть больше',
						href: PUBLIC_ROUTE.BLOG.RUBRIC(post.rubric_id.slug),
					}}
				/>
			)}
		</>
	)
}

export default Post
