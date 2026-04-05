'use client'

import heroImage from '@/assets/images/hero.webp'
import { SOCIAL_BASE } from '@/base/content/social/social.base'
import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Image from '@/components/common/image/Image'
import Social from '@/components/elements/social/Social'
import MoveRightIcon from '@/components/icons/other/MoveRightIcon'
import QueryForm from '@/components/templates/form/query/QueryForm'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import { formatFile } from '@/utils/formats/file/format-file.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './HomeHero.module.scss'

const HomeHero: FC<IHomePage> = ({ page }) => {
	return (
		<section className={styles.section}>
			<Container className={styles.container} size="lg">
				<div className={styles.wrapper}>
					<Image
						src={heroImage.src}
						width={1600}
						height={650}
						alt="Отдых в Абхазии без посредников"
						decoding="sync"
						loading="eager"
					/>
					<div className={styles.content}>
						<h1 className={styles.heading}>Отдых в Абхазии без посредников</h1>
						<p className={styles.description}>
							Бронируйте отели, дома и квартиры без комиссии
						</p>
						<QueryForm />
					</div>
					<div className={styles.foot}>
						<div className={styles.box}>
							<div className={styles.info}>
								<p className={styles.title}>ТОП 3 направлений</p>
								<p className={styles.text}>
									Присоединяйтесь в социальных сетях
								</p>
							</div>
							<Social className={styles.social} items={SOCIAL_BASE} />
						</div>
						{page.featured_directions.length > 0 && (
							<ul className={styles.directions}>
								{page.featured_directions.map((direction, index) => (
									<li key={index} className={styles.direction}>
										<Link
											className={styles.link}
											href={PUBLIC_ROUTE.DIRECTION(direction.slug)}
										>
											<Image
												{...formatFile(direction.small_poster, {
													width: 330,
													height: 230,
												})}
												decoding="sync"
												loading="eager"
											/>
											<div className={styles.head}>
												<div className={styles.number}>0{index + 1}</div>
												<h4 className={styles.name}>
													{direction.short_heading}
												</h4>
											</div>
											<div className={styles.count}>
												<span>
													{direction.properties_func.count} варианта жилья
												</span>
												<MoveRightIcon />
											</div>
										</Link>
									</li>
								))}
							</ul>
						)}
					</div>
				</div>
			</Container>
		</section>
	)
}

export default HomeHero
