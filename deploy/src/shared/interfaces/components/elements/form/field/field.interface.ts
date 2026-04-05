import type { AllHTMLAttributes, ChangeEvent, FC } from 'react'
import type { FieldError } from 'react-hook-form'

export interface IField extends AllHTMLAttributes<HTMLInputElement> {
	inputClassName?: string
	label?: string
	error?: FieldError
	icon?: FC
	onChange: (e: ChangeEvent<HTMLInputElement>) => void
}
