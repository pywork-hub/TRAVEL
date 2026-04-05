import { IDatePicker } from '@/shared/interfaces/components/elements/form/date-picker/date-picker.interface'
import type { Dispatch, SetStateAction } from 'react'

export interface ILeaveRequestHook {
	dates: IDatePicker['start'][]
	setDates: Dispatch<SetStateAction<IDatePicker['start'][]>>
}
