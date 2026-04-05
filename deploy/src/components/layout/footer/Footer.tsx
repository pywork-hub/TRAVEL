'use client'

import { FOOTER_BASE } from '@/base/content/footer/footer.base'
import { BRAND_NAME, WEBSITE_URL } from '@/base/global/global.base'
import { COMMON_ROUTE, INTERNAL_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Logo from '@/components/elements/logo/Logo'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Footer.module.scss'

const Footer: FC<IHomePage> = ({ page }) => {
	return (
		<footer className={styles.footer}>
			<Container className={styles.wrapper}>
				<div className={styles.box}>
					<div className={styles.logo}>
						<div className={styles.name}>
							<span>{page.category.name_singular}</span>
							<span>{page.name}</span>
						</div>
						<Logo className={styles.icon} />
					</div>
					<div className={styles.about}>
						<Link
							className={styles.phone}
							href={COMMON_ROUTE.PHONE(page.owner.phone)}
						>
							{page.owner.phone}
						</Link>
						<p className={styles.work}>Пн-Пт (с 9:00 до 18:00 мск)</p>
					</div>
				</div>
				<Link className={styles.button} href={`#${INTERNAL_ROUTE.FORM}`}>
					Оставить заявку
				</Link>
			</Container>
			<Container className={styles.bottom}>
				<div className={styles.copyright}>
					<span>© 2025</span>
					<Link className={styles.note} href={WEBSITE_URL}>
						Работает на платформе <span>{BRAND_NAME}</span>
					</Link>
				</div>
				<ul className={styles.policies}>
					{FOOTER_BASE.policies.map((item, index) => (
						<li key={index} className={styles.item}>
							<Link className={styles.link} href={item.href}>
								{item.label}
							</Link>
						</li>
					))}
				</ul>
			</Container>
		</footer>
	)
}

export default Footer
