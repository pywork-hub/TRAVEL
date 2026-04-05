import type { RoomFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { IDatePickerHook } from '@/shared/interfaces/hooks/components/elements/form/date-picker/date-picker.interface'
import type { RefObject } from 'react'

export interface IRoom extends IClassName {
	date: {
		picker: Omit<IDatePickerHook, 'toggle'>
		id?: string
		isShow: boolean
		toggle: (id: string) => void
		ref: RefObject<HTMLDivElement | null>
		buttonRef: RefObject<HTMLButtonElement | null>
	}
	room: RoomFragment
	price: number
	isAuthenticated: boolean
	authToggle: () => void
	requestToggle: () => void
	featuresToggle: () => void
}
