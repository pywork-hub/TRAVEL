import type { Prices } from '@/__generated__/directus/output'
import type { IDatePickerState } from '@/shared/interfaces/hooks/components/elements/form/date-picker/date-picker.interface'

export const mathRoomPricesSum = (
	dates: IDatePickerState['dates'],
	year: number,
	month: number,
	prices: Omit<Prices, 'id' | 'room' | 'property'>[]
): number => {
	if (dates.length === 0) {
		return prices.find((p) => p.year === year && p.month === month)?.price || 0
	}

	if (dates.length === 1) {
		const d = dates[0]
		const priceEntry = prices.find(
			(p) => p.year === d.year && p.month === d.month
		)
		return priceEntry?.price ?? 0
	}

	const start = dates[0]
	const end = dates[1]

	const startDate = new Date(start.year, start.month - 1, start.day)
	const endDate = new Date(end.year, end.month - 1, end.day)

	let current = new Date(startDate)

	const daysCountByMonth: Record<string, number> = {}

	while (current <= endDate) {
		const y = current.getFullYear()
		const m = current.getMonth() + 1

		const key = `${y}-${m}`

		if (!daysCountByMonth[key]) daysCountByMonth[key] = 0
		daysCountByMonth[key]++

		current.setDate(current.getDate() + 1)
	}

	let total = 0

	for (const key in daysCountByMonth) {
		const [yearStr, monthStr] = key.split('-')
		const y = Number(yearStr)
		const m = Number(monthStr)
		const days = daysCountByMonth[key]

		const priceEntry = prices.find((p) => p.year === y && p.month === m)
		if (!priceEntry) continue

		total += priceEntry.price * days
	}

	return total
}
