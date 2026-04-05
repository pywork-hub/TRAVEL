import { useSearchDirections } from '@/hooks/api/directus/direction/useSearchDirections.hook'
import { useDebounce } from '@/hooks/helpers/debounce/useDebounce.hook'
import type { IDatePicker } from '@/shared/interfaces/components/elements/form/date-picker/date-picker.interface'
import { useEffect, useState } from 'react'

export const useQueryForm = () => {
	const [dates, setDates] = useState<IDatePicker['start'][]>([])

	const [isQueryShow, setIsQueryShow] = useState(false)

	const [query, setQuery] = useState({
		direction: {
			short_heading: '',
			slug: '',
		},
		searchTerm: '',
		guests_count: '',
	})

	const onChange = (
		updates: {
			field: keyof typeof query
			value: any
		}[]
	) =>
		setQuery((prev) => {
			const changedFields = updates.reduce(
				(acc, { field, value }) => ({ ...acc, [field]: value }),
				{}
			)

			return { ...prev, ...changedFields }
		})

	const { getDirectionsMutation, directions, isLoading } = useSearchDirections({
		searchTerm: query.searchTerm,
	})

	const debouncedValue = useDebounce(query.searchTerm, 200)

	const filter =
		query.searchTerm.trim().length > 0
			? {
					_or: [
						{ short_heading: { _icontains: query.searchTerm } },
						{ heading: { _icontains: query.searchTerm } },
					],
			  }
			: null

	const getDirections = () => {
		getDirectionsMutation({
			variables: {
				filter: filter as any,
			},
		})

		setIsQueryShow(true)
	}

	useEffect(() => {
		if (debouncedValue) {
			getDirections()
		} else {
			setIsQueryShow(false)
		}
	}, [debouncedValue])

	const now = new Date()
	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const year = moscow.getFullYear()
	const month = moscow.getMonth() + 1
	const day = moscow.getDate()

	const start = {
		year,
		month,
		day,
	}

	const end = {
		year: year,
		month: 12,
		day: new Date(year, 12, 0).getDate(),
	}

	return {
		start,
		end,
		dates,
		setDates,
		directions,
		isLoading,
		query,
		onChange,
		getDirections,
		isQueryShow,
	}
}
