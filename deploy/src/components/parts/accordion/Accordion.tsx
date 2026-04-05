'use client'

import CircleChevronDownIcon from '@/components/icons/other/CircleChevronDownIcon'
import type { IAccordion } from '@/shared/interfaces/components/parts/accordion/accordion.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { useState, type FC } from 'react'
import styles from './Accordion.module.scss'

const Accordion: FC<IAccordion> = ({ className, accordion }) => {
	const [isShow, setIsShow] = useState(false)

	return (
		<li
			className={formatClassName([
				styles.accordion,
				isShow ? styles.opened : styles.closed,
				className,
			])}
		>
			<button
				className={styles.toggle}
				onClick={() => setIsShow((prev) => !prev)}
			>
				<span className={styles.heading}>{accordion.heading}</span>
				<CircleChevronDownIcon />
			</button>
			{isShow && <p className={styles.description}>{accordion.description}</p>}
		</li>
	)
}

export default Accordion
