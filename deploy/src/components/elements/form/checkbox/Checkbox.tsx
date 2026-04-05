import type { ICheckbox } from '@/shared/interfaces/components/elements/form/checkbox/checkbox.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import globalStyles from '../Form.module.scss'
import styles from './Checkbox.module.scss'

const Checkbox: FC<ICheckbox> = ({
	className,
	inputClassName,
	labelClassName,
	label,
	error,
	...rest
}) => {
	return (
		<label className={formatClassName([styles.field, className])}>
			<input
				type="checkbox"
				className={formatClassName([styles.input, inputClassName])}
				{...rest}
			/>
			{error ? (
				<span className={globalStyles.error}>{error.message}</span>
			) : (
				<span className={labelClassName}>{label}</span>
			)}
		</label>
	)
}

export default Checkbox
