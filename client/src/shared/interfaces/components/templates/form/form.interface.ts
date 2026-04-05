import type {
	ApplyPromocodeInput,
	EditProfileInput,
	EditProperty,
	EditPropertyInput,
	LeaveComplaintInput,
	LeaveRequestInput,
	LeaveReviewInput,
	SelectItemFragment,
} from '@/__generated__/server/output'
import type { RefObject } from 'react'
import type {
	Control,
	FieldErrors,
	SubmitHandler,
	UseFieldArrayReturn,
	UseFormHandleSubmit,
	UseFormRegister,
	UseFormReturn,
	UseFormSetValue,
} from 'react-hook-form'
import type { ISelectOption } from '../../elements/form/select/select.interface'

export interface IFormState {
	id?: string
	isShow: boolean
	toggle: () => void
	ref: RefObject<HTMLDivElement | null>
	buttonRef: RefObject<HTMLButtonElement | null>
}

export interface ILeaveReviewForm {
	state: IFormState
	form: {
		control: Control<LeaveReviewInput, any, LeaveReviewInput>
		register: UseFormRegister<LeaveReviewInput>
		errors: FieldErrors<LeaveReviewInput>
		handleSubmit: UseFormHandleSubmit<LeaveReviewInput, LeaveReviewInput>
		onSubmit: SubmitHandler<LeaveReviewInput>
		isLoading: boolean
	}
}

export interface ILeaveComplaintForm {
	state: IFormState
	form: {
		register: UseFormRegister<LeaveComplaintInput>
		errors: FieldErrors<LeaveComplaintInput>
		handleSubmit: UseFormHandleSubmit<LeaveComplaintInput, LeaveComplaintInput>
		onSubmit: SubmitHandler<LeaveComplaintInput>
		isLoading: boolean
	}
}

export interface IEditPropertyForm {
	errors: {
		location?: string | undefined
		poster?: string | undefined
		banner?: string | undefined
		files?: string | undefined
		rooms?:
			| {
					files?: string | undefined
			  }[]
			| undefined
	}
	data: {
		property: EditProperty
		categories: SelectItemFragment[]
		directions: SelectItemFragment[]
		property_features: SelectItemFragment[]
		room_features: SelectItemFragment[]
		beds: SelectItemFragment[]
	}
	state: IFormState
	media: {
		poster: string
		banner: string
		files: (string | null)[]
	}
	location: {
		query: string
		handleLocation: (value: string) => void
		onLocation: (selected: string) => Promise<void>
		suggestions: string[]
	}
	form: UseFormReturn<EditPropertyInput, any, EditPropertyInput> & {
		onClick: () => void
		onSubmit: SubmitHandler<EditPropertyInput>
		isQueryLoading: boolean
		isMutationLoading: boolean
	}
	accordionForm: UseFieldArrayReturn<EditPropertyInput, 'accordions', 'id'>
	roomForm: UseFieldArrayReturn<EditPropertyInput, 'rooms', 'id'>
}

export interface IEditPropertyRoomForm {
	errors: {
		location?: string | undefined
		poster?: string | undefined
		banner?: string | undefined
		files?: string | undefined
		rooms?:
			| {
					files?: string | undefined
			  }[]
			| undefined
	}
	roomIndex: number
	form: UseFormReturn<EditPropertyInput, any, EditPropertyInput>
	roomForm: UseFieldArrayReturn<EditPropertyInput, 'rooms', 'id'>
	data: {
		property: EditProperty
		categories: SelectItemFragment[]
		directions: SelectItemFragment[]
		property_features: SelectItemFragment[]
		room_features: SelectItemFragment[]
		beds: SelectItemFragment[]
	}
}

export interface ILeaveRequestForm {
	options: ISelectOption[]
	state: IFormState
	form: {
		control: Control<LeaveRequestInput, any, LeaveRequestInput>
		register: UseFormRegister<LeaveRequestInput>
		errors: FieldErrors<LeaveRequestInput>
		handleSubmit: UseFormHandleSubmit<LeaveRequestInput, LeaveRequestInput>
		onSubmit: SubmitHandler<LeaveRequestInput>
		isLoading: boolean
	}
}

export interface IPromocodeForm {
	form: {
		register: UseFormRegister<ApplyPromocodeInput>
		errors: FieldErrors<ApplyPromocodeInput>
		handleSubmit: UseFormHandleSubmit<ApplyPromocodeInput, ApplyPromocodeInput>
		onSubmit: SubmitHandler<ApplyPromocodeInput>
		isLoading: boolean
	}
}

export interface IEditProfileForm {
	state: IFormState
	form: {
		oldAvatarPath?: string | null
		newAvatarPath?: string | null
		setValue: UseFormSetValue<EditProfileInput>
		register: UseFormRegister<EditProfileInput>
		errors: FieldErrors<EditProfileInput>
		handleSubmit: UseFormHandleSubmit<EditProfileInput, EditProfileInput>
		onSubmit: SubmitHandler<EditProfileInput>
		isLoading: boolean
	}
}

export interface IQueryForm {
	variant?: 'bar' | 'card'
}
