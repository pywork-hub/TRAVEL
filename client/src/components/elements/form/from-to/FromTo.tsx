import type { IFromTo } from '@/shared/interfaces/components/elements/form/from-to/from-to.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { ChangeEvent, FC } from 'react'
import globalStyles from '../Form.module.scss'

const FromTo: FC<IFromTo> = ({ className, min, max }) => {
	const handleChange = (
		event: ChangeEvent<HTMLInputElement>,
		onChange: (e: any) => void
	) => {
		const cleanedValue = event.currentTarget.value.replace(/\D+/g, '')

		event.currentTarget.value = cleanedValue

		onChange?.(event)
	}

	return (
		<div className={formatClassName([globalStyles.field, className])}>
			<input
				className={formatClassName([globalStyles.input, min.inputClassName])}
				onChange={(e) => handleChange(e, min.onChange)}
				value={min.value || ''}
				placeholder={min.placeholder}
			/>
			<input
				className={formatClassName([globalStyles.input, max.inputClassName])}
				onChange={(e) => handleChange(e, max.onChange)}
				value={max.value || ''}
				placeholder={max.placeholder}
			/>
		</div>
	)
}

export default FromTo
