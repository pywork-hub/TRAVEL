import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import ClockFadingIcon from '@/components/icons/other/ClockFadingIcon'
import MouseClickIcon from '@/components/icons/other/MouseClickIcon'
import type { IBlogPost } from '@/shared/interfaces/components/parts/blog-post/blog-post.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './BlogPost.module.scss'

const BlogPost: FC<IBlogPost> = ({ className, post, size }) => {
	const isBig = size === 'lg'
	const isMedium = size === 'md'

	return (
		<li className={formatClassName([styles.post, styles[size], className])}>
			<Link className={styles.link} href={PUBLIC_ROUTE.BLOG.POST(post.slug)}>
				<div className={styles.media}>
					<div className={styles.badge}>
						<ClockFadingIcon />
						<span>{post.duration} мин</span>
					</div>
					<Image
						{...formatFile(isBig ? post.banner : post.poster, {
							width: isBig ? 1000 : isMedium ? 700 : 1000,
							height: isBig ? 400 : isMedium ? 700 : 600,
						})}
						decoding="async"
						loading="lazy"
					/>
				</div>
				<div className={styles.card}>
					{isBig ? (
						<>
							<div className={styles.box}>
								<h4 className={styles.heading}>{post.short_name}</h4>
								<p className={styles.description}>{post.excerpt}</p>
							</div>
							<div className={styles.terms}>
								<div className={styles.rubric}>{post.rubric_id.name}</div>
								<div className={styles.action}>
									<MouseClickIcon />
								</div>
							</div>
						</>
					) : (
						<>
							<div className={styles.rubric}>{post.rubric_id.name}</div>
							<div className={styles.box}>
								<h4 className={styles.heading}>{post.short_name}</h4>
								<p className={styles.description}>{post.excerpt}</p>
							</div>
							<div className={styles.action}>
								<MouseClickIcon />
							</div>
						</>
					)}
				</div>
			</Link>
		</li>
	)
}

export default BlogPost
