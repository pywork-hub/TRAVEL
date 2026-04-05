import type { AllHTMLAttributes, ChangeEvent } from 'react'
import type { FieldError } from 'react-hook-form'

export interface ITextarea extends AllHTMLAttributes<HTMLTextAreaElement> {
	inputClassName?: string
	label?: string
	error?: FieldError
	onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void
}
