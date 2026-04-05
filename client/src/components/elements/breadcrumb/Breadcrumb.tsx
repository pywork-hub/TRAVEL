import { PUBLIC_ROUTE } from '@/base/route/route.base'
import ChevronRightIcon from '@/components/icons/other/ChevronRightIcon'
import type { IBreadcrumb } from '@/shared/interfaces/components/elements/breadcrumb/breadcrumb.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Breadcrumb.module.scss'

const Breadcrumb: FC<IBreadcrumb> = ({ items, className }) => {
	return (
		<ul className={formatClassName([styles.items, className])}>
			<li className={styles.item}>
				<Link className={styles.link} href={PUBLIC_ROUTE.HOME}>
					<span>Главная</span>
					{items.length >= 1 && <ChevronRightIcon />}
				</Link>
			</li>
			{items.map((item, index) => (
				<li key={index} className={styles.item}>
					<Link className={styles.link} href={item.href}>
						<span>{item.label}</span>
						{index + 1 < items.length && <ChevronRightIcon />}
					</Link>
				</li>
			))}
		</ul>
	)
}

export default Breadcrumb
