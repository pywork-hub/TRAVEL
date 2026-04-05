import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import MoveRightIcon from '@/components/icons/other/MoveRightIcon'
import type { IDirection } from '@/shared/interfaces/components/parts/direction/direction.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Direction.module.scss'

const Direction: FC<IDirection> = ({ direction, className }) => {
	return (
		<li className={formatClassName([styles.direction, className])}>
			<Link
				className={styles.link}
				href={PUBLIC_ROUTE.DIRECTION(direction.slug)}
			>
				<Image
					{...formatFile(direction.poster, {
						width: 500,
						height: 550,
					})}
					decoding="async"
					loading="lazy"
				/>
				<div className={styles.box}>
					<h4 className={styles.heading}>{direction.short_heading}</h4>
					<p className={styles.excerpt}>{direction.excerpt}</p>
					<div className={styles.count}>
						<span>{direction.properties_func.count} варианта жилья</span>
						<MoveRightIcon />
					</div>
				</div>
			</Link>
		</li>
	)
}

export default Direction
