import type { TypeAuth } from '@/shared/types/components/templates/auth/auth.type'
import type { Dispatch, RefObject, SetStateAction } from 'react'

export interface IAuth {
	type: TypeAuth
	setType: Dispatch<SetStateAction<TypeAuth>>
	ref: RefObject<HTMLDivElement | null>
	buttonRef: RefObject<HTMLButtonElement | null>
	toggle: () => void
}

export interface IAuthForm {
	closeForm: () => void
}
