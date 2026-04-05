import {
	useViewsLazyQuery,
	type ViewFragment,
} from '@/__generated__/directus/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import type { IDatePicker } from '@/shared/interfaces/components/elements/form/date-picker/date-picker.interface'
import type { IAccountDashboard } from '@/shared/interfaces/components/screens/account/account.interface'
import { formatToISODate } from '@/utils/formats/date/format-to-iso-date.util'
import { generateChartDates } from '@/utils/helpers/shadcn/generate-chart-dates.util'
import { useEffect, useMemo, useState } from 'react'

export const useViews = (property: IAccountDashboard['dashboard']) => {
	const now = new Date()
	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const year = moscow.getFullYear()
	const month = moscow.getMonth() + 1
	const day = moscow.getDate()

	const start = {
		year: property.created_at_func.year,
		month: property.created_at_func.month,
		day: property.created_at_func.day,
	}

	const end = { year, month, day }

	const picker = useOutside<HTMLDivElement>()

	const [views, setViews] = useState<ViewFragment[]>(property.views)

	const [dates, setDates] = useState<IDatePicker['start'][]>([])
	const [range, setRange] = useState<string | null>('today')

	const [getViews, { data, loading }] = useViewsLazyQuery(APOLLO_OPTIONS)

	const startDate = dates[0]
	const endDate = dates[1]

	const filter = useMemo(() => {
		if (range === 'today') {
			const s = new Date(year, month - 1, day).toISOString()
			const e = new Date(year, month - 1, day, 23, 59, 59, 999).toISOString()

			return {
				property: { id: { _eq: property.id } },
				viewed_at: { _between: [s, e] },
			}
		}

		if (range === 'yesterday') {
			const prev = new Date()
			prev.setDate(prev.getDate() - 1)

			const s = new Date(
				prev.getFullYear(),
				prev.getMonth(),
				prev.getDate()
			).toISOString()
			const e = new Date(
				prev.getFullYear(),
				prev.getMonth(),
				prev.getDate(),
				23,
				59,
				59,
				999
			).toISOString()

			return {
				property: { id: { _eq: property.id } },
				viewed_at: { _between: [s, e] },
			}
		}

		if (range === 'week') {
			const weekAgo = new Date()
			weekAgo.setDate(weekAgo.getDate() - 7)

			return {
				property: { id: { _eq: property.id } },
				viewed_at: { _gte: weekAgo.toISOString() },
			}
		}

		if (range === 'month') {
			const monthAgo = new Date()
			monthAgo.setMonth(monthAgo.getMonth() - 1)

			return {
				property: { id: { _eq: property.id } },
				viewed_at: { _gte: monthAgo.toISOString() },
			}
		}

		if (startDate) {
			const startISO = formatToISODate(startDate, false)
			const endISO = endDate
				? formatToISODate(endDate, true)
				: formatToISODate(startDate, true)

			return {
				property: { id: { _eq: property.id } },
				viewed_at: { _between: [startISO, endISO] },
			}
		}

		return null
	}, [dates, range, property.id])

	useEffect(() => {
		if (!filter) return
		getViews({ variables: { filter } } as any)
	}, [filter])

	useEffect(() => {
		if (data?.views) {
			setViews(data.views)
		}
	}, [data])

	const filteredData = useMemo(() => generateChartDates(views), [views])

	useEffect(() => {
		if (range) {
			setDates([])
		}
	}, [range])

	return {
		startDate,
		endDate,
		start,
		end,
		filteredData,
		isLoading: loading,
		picker,
		dates,
		setDates,
		range,
		setRange,
		views,
	}
}
