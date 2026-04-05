import Container from '@/components/common/container/Container'
import Image from '@/components/common/image/Image'
import CalendarCheckIcon from '@/components/icons/other/CalendarCheckIcon'
import EyeIcon from '@/components/icons/other/EyeIcon'
import Slider from '@/components/templates/slider/Slider'
import type { ICurrentPost } from '@/shared/interfaces/api/directus/post/post.interface'
import { formatDate } from '@/utils/formats/date/format-date.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import type { FC } from 'react'
import styles from './PostContent.module.scss'
import PostContentShare from './share/PostContentShare'
import PostContentSidebar from './sidebar/PostContentSidebar'

const PostContent: FC<ICurrentPost> = ({ post, relations }) => {
	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				<h1 className={styles.heading}>{post.name}</h1>
				<ul className={styles.terms}>
					<li className={styles.term}>
						<CalendarCheckIcon />
						<span>{formatDate(post.created_at_func)}</span>
					</li>
					<li className={styles.term}>
						<EyeIcon />
						<span>читать {post.duration} мин</span>
					</li>
				</ul>
				<div className={styles.body}>
					<div className={styles.content}>
						{post.content.content.map((node: any, index: number) => {
							switch (node.type) {
								case 'paragraph': {
									const text =
										node.content?.map((c: any) => c.text).join('') ?? ''

									return (
										<p key={index} className={styles.text}>
											{text}
										</p>
									)
								}

								case 'heading': {
									const Tag = `h${node.attrs?.level || 2}` as any

									const text =
										node.content?.map((c: any) => c.text).join('') ?? ''

									return (
										<Tag
											key={index}
											className={styles[`h${node.attrs?.level}`]}
										>
											{text}
										</Tag>
									)
								}

								case 'relation-block': {
									const relation = relations?.[node.attrs?.id]

									if (!relation) return null

									if (relation.type === 'post_image') {
										return (
											<div key={index} className={styles.media}>
												<Image
													{...formatFile(relation.data.file, {
														width: 1000,
														height: 600,
													})}
													decoding="async"
													loading="lazy"
													alt={relation.data.alt}
												/>
											</div>
										)
									}

									if (relation.type === 'sliders') {
										return (
											<Slider
												key={index}
												className={styles.slider}
												headingClassName={styles.heading}
												slider={relation.data}
												itemClassName={styles.slide}
												container="disabled"
											/>
										)
									}

									return null
								}

								default:
									return null
							}
						})}
						<PostContentShare />
					</div>
					<PostContentSidebar post={post} />
				</div>
			</Container>
		</section>
	)
}

export default PostContent
