'use client'

import { FOOTER_BASE } from '@/base/content/footer/footer.base'
import { BRAND_NAME } from '@/base/global/global.base'
import { COMMON_ROUTE, SECURE_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Logo from '@/components/elements/logo/Logo'
import Auth from '@/components/templates/auth/Auth'
import { useAuth } from '@/hooks/components/templates/auth/useAuth.hook'
import { useUserStore } from '@/store/user/user.store'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Footer.module.scss'

const Footer: FC = () => {
	const { user } = useUserStore()

	const { isShow, auth } = useAuth({ initialType: 'login' })

	return (
		<footer className={styles.footer}>
			<Container className={styles.wrapper}>
				<div className={styles.box}>
					<div className={styles.about}>
						<Logo className={styles.logo} />
						<p className={styles.description}>
							Отдых в Абхазии без посредников
						</p>
						<Link
							className={styles.phone}
							href={COMMON_ROUTE.PHONE('88001234567')}
						>
							8 800 123-45-67
						</Link>
						<p className={styles.work}>Пн-Пт (с 9:00 до 18:00 мск)</p>
					</div>
					<ul className={styles.menu}>
						{FOOTER_BASE.menu.map((item, index) => (
							<li key={index} className={styles.item}>
								<Link className={styles.link} href={item.href}>
									{item.label}
								</Link>
							</li>
						))}
					</ul>
				</div>
				<div className={styles.buttons}>
					{user ? (
						<>
							<Link
								className={formatClassName([styles.button, styles.account])}
								href={SECURE_ROUTE.ACCOUNT.DASHBOARD}
							>
								Личный кабинет
							</Link>
							<Link
								className={formatClassName([styles.button, styles.add])}
								href={SECURE_ROUTE.ACCOUNT.DASHBOARD}
							>
								Добавить объект
							</Link>
						</>
					) : (
						<>
							<button
								className={formatClassName([styles.button, styles.add])}
								onClick={auth.toggle}
							>
								Добавить объект
							</button>
							{isShow && <Auth {...auth} />}
						</>
					)}
				</div>
			</Container>
			<Container className={styles.bottom}>
				<p className={styles.copyright}>© 2024-2025 {BRAND_NAME}</p>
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
