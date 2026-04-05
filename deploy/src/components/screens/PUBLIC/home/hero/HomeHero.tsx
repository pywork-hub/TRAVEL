'use client'

import { INTERNAL_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Image from '@/components/common/image/Image'
import QueryForm from '@/components/templates/form/query/QueryForm'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import { formatFile } from '@/utils/formats/file/format-file.util'
import type { FC } from 'react'
import styles from './HomeHero.module.scss'

const HomeHero: FC<IHomePage> = ({ subdomain, page }) => {
	return (
		<section id={INTERNAL_ROUTE.FORM} className={styles.section}>
			<Container className={styles.container} size="lg">
				<div className={styles.wrapper}>
					<Image
						{...formatFile(page.banner, {
							width: 1600,
							height: 650,
						})}
						alt="Отдых в Абхазии без посредников"
						decoding="sync"
						loading="eager"
					/>
					<div className={styles.content}>
						<div className={styles.head}>
							<h1
								className={styles.heading}
							>{`${page.category.name_singular} “${page.name}”`}</h1>
							<p className={styles.description}>
								Комфортный отдых в Абхазии для всей семьи.
							</p>
						</div>
						<QueryForm subdomain={subdomain!} />
						<p className={styles.note}>
							Оставьте заявку и мы свяжемся с Вами в ближайшее время.
						</p>
					</div>
				</div>
			</Container>
		</section>
	)
}

export default HomeHero
