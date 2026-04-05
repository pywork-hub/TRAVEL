import type { IMaskField } from '@/shared/interfaces/components/elements/form/mask-field/mask-field.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { InputMask } from '@react-input/mask'
import type { FC } from 'react'
import styles from '../Form.module.scss'

const MaskField: FC<IMaskField> = ({
	className,
	inputClassName,
	label,
	error,
	settings,
	...rest
}) => {
	return (
		<div className={formatClassName([styles.field, className])}>
			{label && <label className={styles.label}>{label}</label>}
			{error && <span className={styles.error}>{error.message}</span>}
			<InputMask
				className={formatClassName([styles.input, inputClassName])}
				{...settings}
				{...rest}
			/>
		</div>
	)
}

export default MaskField
