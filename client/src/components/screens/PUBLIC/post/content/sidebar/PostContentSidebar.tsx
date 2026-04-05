import QueryForm from '@/components/templates/form/query/QueryForm'
import type { ICurrentPost } from '@/shared/interfaces/api/directus/post/post.interface'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './PostContentSidebar.module.scss'

const PostContentSidebar: FC<ICurrentPost> = ({ post }) => {
	return (
		<div className={styles.sidebar}>
			<div className={styles.box}>
				<h3 className={styles.heading}>Оглавление</h3>
				<ul className={styles.sections}>
					{post.sections.map((section: any, index: number) => (
						<li key={index}>
							<Link className={styles.section} href={`#${section.value}`}>
								{`${index + 1}. ${section.label}`}
							</Link>
						</li>
					))}
				</ul>
			</div>
			<div className={styles.box}>
				<QueryForm variant="card" />
			</div>
		</div>
	)
}

export default PostContentSidebar
