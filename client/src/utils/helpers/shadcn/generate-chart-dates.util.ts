import type { ViewFragment } from '@/__generated__/directus/output'

export const generateChartDates = (views: ViewFragment[]) => {
	const serverData = views.reduce((acc, view) => {
		const {
			website,
			viewed_at_func: { day, month, year },
		} = view

		const date = `${year}-${String(month).padStart(2, '0')}-${String(
			day
		).padStart(2, '0')}`

		if (!acc[date]) {
			acc[date] = { date, desktop: 0, mobile: 0 }
		}

		if (website) {
			acc[date].mobile += 1
		} else {
			acc[date].desktop += 1
		}

		return acc
	}, {} as Record<string, { date: string; desktop: number; mobile: number }>)

	return Object.values(serverData).sort(
		(a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
	)
}
