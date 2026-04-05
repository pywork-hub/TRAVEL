import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import ClockFadingIcon from '@/components/icons/other/ClockFadingIcon'
import MouseClickIcon from '@/components/icons/other/MouseClickIcon'
import type { IPost } from '@/shared/interfaces/components/parts/post/post.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Post.module.scss'

const Post: FC<IPost> = ({ className, post }) => {
	return (
		<li className={formatClassName([styles.post, className])}>
			<Link className={styles.link} href={PUBLIC_ROUTE.BLOG.POST(post.slug)}>
				<div className={styles.badge}>
					<ClockFadingIcon />
					<span>{post.duration} мин</span>
				</div>
				<Image
					{...formatFile(post.poster, {
						width: 500,
						height: 350,
					})}
					decoding="async"
					loading="lazy"
				/>
				<div className={styles.box}>
					<h4 className={styles.name}>{post.short_name}</h4>
					<p className={styles.excerpt}>{post.excerpt}</p>
					<div className={styles.action}>
						<div className={styles.note}>
							<p>Нажмите на фотографию,</p>
							<p>чтобы узнать подробнее</p>
						</div>
						<div className={styles.pulse}>
							<MouseClickIcon />
						</div>
					</div>
				</div>
			</Link>
		</li>
	)
}

export default Post
