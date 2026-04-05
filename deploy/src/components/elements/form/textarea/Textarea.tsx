import type { ITextarea } from '@/shared/interfaces/components/elements/form/textarea/textarea.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import globalStyles from '../Form.module.scss'
import styles from './Textarea.module.scss'

const Textarea: FC<ITextarea> = ({
	className,
	inputClassName,
	label,
	error,
	...rest
}) => {
	return (
		<div className={formatClassName([globalStyles.field, className])}>
			{label && <label className={globalStyles.label}>{label}</label>}
			{error && <span className={globalStyles.error}>{error.message}</span>}
			<textarea
				className={formatClassName([styles.textarea, inputClassName])}
				{...rest}
			/>
		</div>
	)
}

export default Textarea
