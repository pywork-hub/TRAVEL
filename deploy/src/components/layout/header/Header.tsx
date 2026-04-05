'use client'

import { HEADER_BASE } from '@/base/content/header/header.base'
import { COMMON_ROUTE, INTERNAL_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Logo from '@/components/elements/logo/Logo'
import MenuIcon from '@/components/icons/other/MenuIcon'
import XIcon from '@/components/icons/other/XIcon'
import { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import { useState, type FC } from 'react'
import styles from './Header.module.scss'

const Header: FC<IHomePage> = ({ page }) => {
	const [isShow, setIsShow] = useState(false)

	return (
		<header className={styles.header}>
			<Container className={styles.wrapper}>
				<div className={styles.logo}>
					<div className={styles.name}>
						<span>{page.category.name_singular}</span>
						<span>{page.name}</span>
					</div>
					<Logo className={styles.icon} />
				</div>
				<nav
					className={formatClassName([
						styles.navigation,
						isShow && styles.show,
					])}
				>
					<ul className={styles.list}>
						{HEADER_BASE.menu.map((item, index) => (
							<li key={index} className={styles.item}>
								<Link className={styles.link} href={item.href}>
									{item.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>
				<div className={formatClassName([styles.right, isShow && styles.show])}>
					<Link
						className={styles.phone}
						href={COMMON_ROUTE.PHONE(page.owner.phone)}
					>
						{page.owner.phone}
					</Link>
					<Link
						className={styles.button}
						href={`#${INTERNAL_ROUTE.FORM}`}
						onClick={() => setIsShow(false)}
					>
						Оставить заявку
					</Link>
				</div>
				<button
					className={formatClassName([styles.toggle, isShow && styles.close])}
					onClick={() => setIsShow((prev) => !prev)}
				>
					{isShow ? <XIcon /> : <MenuIcon />}
				</button>
			</Container>
		</header>
	)
}

export default Header
