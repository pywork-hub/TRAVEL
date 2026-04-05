'use client'

import { HOME_ABOUT_BASE } from '@/base/content/home/about/home-about.base'
import { SECURE_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Logo from '@/components/elements/logo/Logo'
import Auth from '@/components/templates/auth/Auth'
import { useAuth } from '@/hooks/components/templates/auth/useAuth.hook'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import { useUserStore } from '@/store/user/user.store'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './HomeAbout.module.scss'

const HomeAbout: FC<IClassName> = ({ className }) => {
	const { user } = useUserStore()

	const { isShow, auth } = useAuth({ initialType: 'login' })

	return (
		<section className={className}>
			<Container className={styles.wrapper}>
				<div className={styles.card}>
					<div className={styles.slogan}>
						<p>Сдавайте жилье на</p>
						<Logo className={styles.logo} />
					</div>
					<p className={styles.text}>
						Добавим в каталог жилья и создадим отдельный сайт под Ваш отель,
						гостевой дом, коттедж или квартиру.
					</p>
					{user ? (
						<Link
							className={styles.button}
							href={SECURE_ROUTE.ACCOUNT.DASHBOARD}
						>
							Добавить объект
						</Link>
					) : (
						<>
							<button className={styles.button} onClick={auth.toggle}>
								Добавить объект
							</button>
							{isShow && <Auth {...auth} />}
						</>
					)}
				</div>
				<div className={styles.about}>
					<h2 className={styles.heading}>{HOME_ABOUT_BASE.heading}</h2>
					<div
						className={styles.description}
						dangerouslySetInnerHTML={{
							__html: HOME_ABOUT_BASE.description,
						}}
					/>
				</div>
			</Container>
		</section>
	)
}

export default HomeAbout
