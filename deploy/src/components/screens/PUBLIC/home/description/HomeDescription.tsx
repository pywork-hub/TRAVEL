import Container from '@/components/common/container/Container'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import type { FC } from 'react'
import styles from './HomeDescription.module.scss'

const HomeDescription: FC<IHomePage> = ({ className, page }) => {
	return (
		<section className={className}>
			<Container className={styles.wrapper}>
				<div className={styles.box}>
					<h3 className={styles.heading}>Описание</h3>
					<div
						className={styles.description}
						dangerouslySetInnerHTML={{ __html: page.description }}
					/>
				</div>
			</Container>
		</section>
	)
}

export default HomeDescription
