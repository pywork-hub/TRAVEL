import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { FieldError } from 'react-hook-form'

export interface IRating extends IClassName {
	listClassName?: string
	buttonClassName?: string
	buttonActiveClassName?: string
	label?: string
	error?: FieldError
	value?: number
	onChange?: (value: any) => void
}
