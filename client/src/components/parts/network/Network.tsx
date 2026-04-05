import Image from '@/components/common/image/Image'
import type { INetwork } from '@/shared/interfaces/components/parts/network/network.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Network.module.scss'

const Network: FC<INetwork> = ({ className, network }) => {
	return (
		<li
			className={formatClassName([
				styles.network,
				styles[network.side],
				className,
			])}
		>
			<Image {...network.image} />
			<div className={styles.box}>
				<div className={styles.info}>
					<h4 className={styles.heading}>{network.heading}</h4>
					{network.description && (
						<p className={styles.description}>{network.description}</p>
					)}
				</div>
				<Link className={styles.button} href={network.button.href}>
					{network.button.label}
				</Link>
			</div>
		</li>
	)
}

export default Network
