import Container from '@/components/common/container/Container'
import Accordion from '@/components/parts/accordion/Accordion'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'
import type { FC } from 'react'
import styles from './PropertyFaq.module.scss'

const PropertyFaq: FC<ICurrentProperty> = ({ className, property }) => {
	return (
		<section className={className}>
			<Container className={styles.wrapper}>
				<div className={styles.box}>
					<h3 className={styles.heading}>Частые вопросы</h3>
					<ul className={styles.accordions}>
						{property.faq.map((accordion, index) => (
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

export default PropertyFaq
