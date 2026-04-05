import Container from '@/components/common/container/Container'
import Accordion from '@/components/parts/accordion/Accordion'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import type { FC } from 'react'
import styles from './HomeFaq.module.scss'

const HomeFaq: FC<IHomePage> = ({ className, page }) => {
	return (
		<section className={className}>
			<Container className={styles.wrapper}>
				<div className={styles.box}>
					<h3 className={styles.heading}>Частые вопросы</h3>
					<ul className={styles.accordions}>
						{page.faq.map((accordion, index) => (
							<Accordion
								key={index}
								className={styles.accordion}
								accordion={accordion}
							/>
						))}
					</ul>
				</div>
			</Container>
		</section>
	)
}

export default HomeFaq
