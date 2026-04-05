import { ADVANTAGES_BASE } from '@/base/content/advantages/advantages.base'
import { BRAND_NAME } from '@/base/global/global.base'
import Container from '@/components/common/container/Container'
import Advantage from '@/components/parts/advantage/Advantage'
import type { FC } from 'react'
import styles from './HomeAdvantages.module.scss'

const HomeAdvantages: FC = () => {
	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				<div className={styles.head}>
					<div className={styles.box}>
						<h2 className={styles.heading}>
							С помощью {BRAND_NAME} Вы легко найдете подходящий номер или
							коттедж
						</h2>
						<p className={styles.description}>
							Бронируйте выгодно без комиссий и переплат
						</p>
					</div>
					<div className={styles.badge}>Почему мы</div>
				</div>
				<ul className={styles.advantages}>
					{ADVANTAGES_BASE.map((advantage) => (
						<Advantage
							key={advantage.number}
							className={styles.advantage}
							advantage={advantage}
						/>
					))}
				</ul>
			</Container>
		</section>
	)
}

export default HomeAdvantages
