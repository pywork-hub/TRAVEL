import type { IAdvantage } from '@/shared/interfaces/components/parts/advantage/advantage.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Advantage.module.scss'

const Advantage: FC<IAdvantage> = ({ className, advantage }) => {
	return (
		<li className={formatClassName([styles.advantage, className])}>
			<div className={styles.box}>
				<h4 className={styles.heading}>{advantage.heading}</h4>
				<p className={styles.description}>{advantage.description}</p>
			</div>
			<div className={styles.number}>0{advantage.number}</div>
		</li>
	)
}

export default Advantage
