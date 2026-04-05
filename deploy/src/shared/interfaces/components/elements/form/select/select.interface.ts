import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { FC } from 'react'
import type { FieldError } from 'react-hook-form'

export interface ISelectOption {
	label: string
	value: any
}

export interface ISelect extends IClassName {
	label?: string
	error?: FieldError
	toggleClassName?: string
	listClassName?: string
	itemClassName?: string
	buttonClassName?: string
	placeholder?: string
	options: ISelectOption[]
	icon?: FC
	value: any
	onChange: (...event: any[]) => void
}
