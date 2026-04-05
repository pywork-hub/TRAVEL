import type { IUploadFilters } from '@/shared/interfaces/hooks/components/elements/form/upload/upload.interface'
import type { AllHTMLAttributes, PropsWithChildren } from 'react'
import type { FieldError } from 'react-hook-form'

export interface IUpload
	extends Omit<AllHTMLAttributes<HTMLInputElement>, 'onChange'>,
		PropsWithChildren {
	mediaClassName?: string
	inputClassName?: string
	label?: string
	error?: FieldError
	oldValue?: string
	onChange?: (file: any) => void
	onDelete?: () => void
	isMultiple?: boolean
	filters?: IUploadFilters
}
