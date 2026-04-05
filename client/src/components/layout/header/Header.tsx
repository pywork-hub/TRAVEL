'use client'

import { SECURE_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Logo from '@/components/elements/logo/Logo'
import HeartIcon from '@/components/icons/other/HeartIcon'
import HouseIcon from '@/components/icons/other/HouseIcon'
import { useUserStore } from '@/store/user/user.store'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Header.module.scss'
import HeaderAuth from './auth/HeaderAuth'

const Header: FC = () => {
	const { isLoading, user } = useUserStore()

	return (
		<header className={styles.header}>
			<Container className={styles.wrapper}>
				<Logo className={styles.logo} />
				{!isLoading && (
					<div className={styles.box}>
						{user ? (
							<>
								<Link className={styles.favorite} href={SECURE_ROUTE.FAVORITES}>
									<HeartIcon />
									<span>Избранное</span>
								</Link>
								<Link
									className={styles.account}
									href={SECURE_ROUTE.ACCOUNT.DASHBOARD}
								>
									<HouseIcon />
									<span>Сдать жилье</span>
								</Link>
							</>
						) : (
							<HeaderAuth />
						)}
					</div>
				)}
			</Container>
		</header>
	)
}

export default Header
