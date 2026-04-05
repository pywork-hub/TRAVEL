import type { IDatePickerState } from '@/shared/interfaces/hooks/components/elements/form/date-picker/date-picker.interface'

export const formatToISODate = (
	date: IDatePickerState['dates'][0],
	endOfDay = false
) => {
	const { year, month, day } = date

	const iso = new Date(
		year,
		month - 1,
		day,
		endOfDay ? 23 : 0,
		endOfDay ? 59 : 0,
		endOfDay ? 59 : 0,
		endOfDay ? 999 : 0
	).toISOString()

	return iso
}
