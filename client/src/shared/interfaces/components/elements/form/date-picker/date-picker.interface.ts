import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { IDatePickerHook } from '@/shared/interfaces/hooks/components/elements/form/date-picker/date-picker.interface'
import type { RefObject } from 'react'

export interface IDatePicker extends IClassName, IDatePickerHook {
	ref: RefObject<HTMLDivElement | null>
	toggle: () => void
}
