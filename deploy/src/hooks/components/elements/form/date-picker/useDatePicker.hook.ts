import type { IDatePickerHook } from '@/shared/interfaces/hooks/components/elements/form/date-picker/date-picker.interface'
import { useState } from 'react'

export const useDatePicker = ({
	dates,
	start,
	end,
	excludes,
}: IDatePickerHook) => {
	const makeMSKDate = (y: number, m: number, d: number) =>
		new Date(
			`${y}-${String(m).padStart(2, '0')}-${String(d).padStart(
				2,
				'0'
			)}T00:00:00+03:00`
		)

	const [selectedDates, setSelectedDates] =
		useState<{ year: number; month: number; day?: number }[]>(dates)

	const [hoverDate, setHoverDate] = useState<{
		year: number
		month: number
		day: number
	} | null>(null)

	const onDayClick = (dateStr: string) => {
		const [year, month, day] = dateStr.split('-').map(Number)
		const clicked = { year, month, day }
		const clickedTime = new Date(year, month - 1, day).getTime()

		if (selectedDates.length === 0) {
			setSelectedDates([clicked])
			return
		}

		if (selectedDates.length === 1) {
			const first = selectedDates[0]
			const firstTime = new Date(
				first.year,
				first.month - 1,
				first.day
			).getTime()

			if (firstTime === clickedTime) return

			const sorted =
				firstTime < clickedTime ? [first, clicked] : [clicked, first]

			setSelectedDates(sorted)
			return
		}

		setSelectedDates([clicked])
	}

	const onDayHover = (dateStr: string | null) => {
		if (selectedDates.length !== 1) {
			setHoverDate(null)
			return
		}

		if (!dateStr) {
			return
		}

		const [year, month, day] = dateStr.split('-').map(Number)
		setHoverDate({ year, month, day })
	}

	const getDays = () => {
		const now = new Date()
		const rangeStart = makeMSKDate(start.year, start.month, 1)

		let rangeEnd: Date
		if (!end) {
			rangeEnd = makeMSKDate(
				now.getFullYear(),
				now.getMonth() + 1,
				now.getDate()
			)
		} else {
			const endDay = end.day ?? 31
			rangeEnd = makeMSKDate(end.year, end.month, endDay)
		}

		const result: Record<
			string,
			{
				weeks: ({
					date: string
					day: number
					isDisabled: boolean
					isChecked: boolean
					isBetween: boolean
					isStart: boolean
					isEnd: boolean
				} | null)[][]
			}
		> = {}

		let cur = new Date(rangeStart)

		const selected = selectedDates.map(
			(d) =>
				new Date(
					`${d.year}-${String(d.month).padStart(2, '0')}-${String(
						d.day
					).padStart(2, '0')}`
				)
		)

		const hover = hoverDate
			? new Date(
					`${hoverDate.year}-${String(hoverDate.month).padStart(
						2,
						'0'
					)}-${String(hoverDate.day).padStart(2, '0')}`
			  )
			: null

		const daysByMonth: Record<
			string,
			{
				date: string
				day: number
				isDisabled: boolean
				isChecked: boolean
				isBetween: boolean
				isStart: boolean
				isEnd: boolean
			}[]
		> = {}

		while (cur <= rangeEnd) {
			const year = cur.getFullYear()
			const month = cur.getMonth() + 1
			const day = cur.getDate()

			const key = `${year}-${String(month).padStart(2, '0')}`

			if (!daysByMonth[key]) daysByMonth[key] = []

			const isExcludedMonth =
				excludes &&
				excludes.some((ex) => {
					if (ex.year && ex.month) return ex.year === year && ex.month === month
					if (ex.year && !ex.month) return ex.year === year
					if (!ex.year && ex.month) return ex.month === month
					return false
				})

			let isDisabled = Boolean(isExcludedMonth)

			if (
				!isExcludedMonth &&
				start.day &&
				year === start.year &&
				month === start.month &&
				day < start.day
			) {
				isDisabled = true
			}

			if (end && !isExcludedMonth && year === end.year && month === end.month) {
				const limit = end.day ?? 31
				if (day > limit) isDisabled = true
			}

			if (!end && !isExcludedMonth) {
				const tY = now.getFullYear()
				const tM = now.getMonth() + 1
				const tD = now.getDate()
				if (year === tY && month === tM && day > tD) isDisabled = true
			}

			const dateString = `${year}-${String(month).padStart(2, '0')}-${String(
				day
			).padStart(2, '0')}`

			const dateObj = new Date(dateString)
			let isChecked = false
			let isBetween = false
			let isStart = false
			let isEnd = false

			if (selected.length === 1) {
				if (dateObj.getTime() === selected[0].getTime()) {
					isChecked = true
					isStart = true
					isEnd = true
				}

				if (hover) {
					const a = selected[0].getTime()
					const b = hover.getTime()
					const min = Math.min(a, b)
					const max = Math.max(a, b)
					if (dateObj.getTime() >= min && dateObj.getTime() <= max) {
						isBetween = true
					}
				}
			}

			if (selected.length === 2) {
				const [a, b] = selected
				const min = Math.min(a.getTime(), b.getTime())
				const max = Math.max(a.getTime(), b.getTime())

				if (dateObj.getTime() === a.getTime()) {
					isChecked = true
					isStart = true
				}
				if (dateObj.getTime() === b.getTime()) {
					isChecked = true
					isEnd = true
				}
				if (dateObj.getTime() > min && dateObj.getTime() < max) {
					isBetween = true
				}
			}

			daysByMonth[key].push({
				date: dateString,
				day,
				isDisabled,
				isChecked,
				isBetween,
				isStart,
				isEnd,
			})

			cur.setDate(day + 1)
		}

		for (const key of Object.keys(daysByMonth)) {
			const days = daysByMonth[key]
			const firstDate = new Date(days[0].date)

			let weekDay = firstDate.getDay()
			if (weekDay === 0) weekDay = 7

			const weeks: any[][] = []
			let currentWeek: any[] = new Array(7).fill(null)

			let index = weekDay - 1
			currentWeek[index] = days[0]

			for (let i = 1; i < days.length; i++) {
				index++
				if (index > 6) {
					weeks.push(currentWeek)
					currentWeek = new Array(7).fill(null)
					index = 0
				}
				currentWeek[index] = days[i]
			}

			weeks.push(currentWeek)
			result[key] = { weeks }
		}

		return Object.keys(result).map((key) => {
			const [year, month] = key.split('-').map(Number)

			return {
				year,
				month,
				weeks: result[key].weeks,
			}
		})
	}

	const items = getDays()
	const now = new Date()
	const currentYear = now.getFullYear()
	const currentMonth = now.getMonth() + 1

	const totalPages = items.length

	const currentIndex = items.findIndex(
		(item) => item.year === currentYear && item.month === currentMonth
	)

	const [page, setPage] = useState(currentIndex)

	let visibleItems = []

	// if (items[page + 1]) {
	// 	visibleItems = [items[page], items[page + 1]]
	// } else if (items[page - 1]) {
	// 	visibleItems = [items[page - 1], items[page]]
	// } else {
	// 	visibleItems = [items[page]]
	// }
	const current = items[page]

	if (items.length === 1) {
		visibleItems = [current]
	} else {
		const next = items[(page + 1) % items.length]
		visibleItems = [current, next]
	}

	const onPrev = () => {
		setPage((p) => (p - 1 < 0 ? items.length - 1 : p - 1))
	}

	const onNext = () => {
		setPage((p) => (p + 1 >= items.length ? 0 : p + 1))
	}
	console.log(selectedDates)
	const getNightsFromStart = (
		day: { year: number; month: number; day: number } | null
	) => {
		if (!day || selectedDates.length === 0) return '0 ночей'

		const start = selectedDates[0]

		const startTime = new Date(
			start.year,
			start.month - 1,
			start.day!
		).getTime()

		const hoverTime = new Date(day.year, day.month - 1, day.day!).getTime()

		const nights = Math.abs(
			Math.round((hoverTime - startTime) / (1000 * 60 * 60 * 24))
		)

		const formatNights = (n: number) => {
			if (n % 10 === 1 && n % 100 !== 11) return 'ночь'
			if ([2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100))
				return 'ночи'
			return 'ночей'
		}

		return `${nights} ${formatNights(nights)}`
	}

	return {
		hoverDate,
		getNightsFromStart,
		totalPages,
		visibleItems,
		onPrev,
		onNext,
		onDayClick,
		onDayHover,
		selectedDates,
	}
}
