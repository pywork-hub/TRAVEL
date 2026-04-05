import { HOME_NETWORKS_BASE } from '@/base/content/home/networks/home-networks.base'
import Container from '@/components/common/container/Container'
import Network from '@/components/parts/network/Network'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { FC } from 'react'
import styles from './HomeNetworks.module.scss'

const HomeNetworks: FC<IClassName> = ({ className }) => {
	return (
		<section className={className}>
			<Container className={styles.wrapper}>
				<ul className={styles.networks}>
					{HOME_NETWORKS_BASE.map((network, index) => (
						<Network key={index} className={styles.network} network={network} />
					))}
				</ul>
			</Container>
		</section>
	)
}

export default HomeNetworks
