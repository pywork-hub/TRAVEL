import CheckIcon from '@/components/icons/other/CheckIcon'
import type { IRadio } from '@/shared/interfaces/components/elements/form/radio/radio.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Radio.module.scss'

const Radio: FC<IRadio> = ({
	className,
	radioClassName,
	isSelected,
	label,
	onClick,
}) => {
	return (
		<button
			type="button"
			className={formatClassName([styles.button, className])}
			onClick={onClick}
		>
			<div
				className={formatClassName([
					styles.radio,
					isSelected && styles.selected,
					radioClassName,
				])}
			>
				<CheckIcon />
			</div>
			<span className={styles.label}>{label}</span>
		</button>
	)
}

export default Radio
