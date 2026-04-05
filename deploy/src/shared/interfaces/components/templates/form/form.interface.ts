import type { LeaveWebsiteRequestInput } from '@/__generated__/server/output'
import type { RefObject } from 'react'
import type {
	Control,
	FieldErrors,
	SubmitHandler,
	UseFormHandleSubmit,
	UseFormRegister,
} from 'react-hook-form'
import type { ISelectOption } from '../../elements/form/select/select.interface'

export interface IFormState {
	id?: string
	isShow: boolean
	toggle: () => void
	ref: RefObject<HTMLDivElement | null>
	buttonRef: RefObject<HTMLButtonElement | null>
}

export interface ILeaveRequestForm {
	options: ISelectOption[]
	state: IFormState
	form: {
		control: Control<LeaveWebsiteRequestInput, any, LeaveWebsiteRequestInput>
		register: UseFormRegister<LeaveWebsiteRequestInput>
		errors: FieldErrors<LeaveWebsiteRequestInput>
		handleSubmit: UseFormHandleSubmit<
			LeaveWebsiteRequestInput,
			LeaveWebsiteRequestInput
		>
		onSubmit: SubmitHandler<LeaveWebsiteRequestInput>
		isLoading: boolean
	}
}

export interface IQueryForm {
	subdomain: string
	variant?: 'bar' | 'card'
}
