import type { IField } from '@/shared/interfaces/components/elements/form/field/field.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { createElement, type FC } from 'react'
import styles from '../Form.module.scss'

const Field: FC<IField> = ({
	className,
	inputClassName,
	type,
	label,
	error,
	icon,
	onChange,
	...rest
}) => {
	return (
		<div className={formatClassName([styles.field, className])}>
			{label && <label className={styles.label}>{label}</label>}
			{error && <span className={styles.error}>{error.message}</span>}
			{icon && createElement(icon)}
			<input
				className={formatClassName([styles.input, inputClassName])}
				onChange={
					type !== 'number'
						? onChange
						: (event) => {
								event.currentTarget.value = event.currentTarget.value.replace(
									/\D+/g,
									''
								)

								onChange?.(event)
						  }
				}
				{...rest}
			/>
		</div>
	)
}

export default Field
