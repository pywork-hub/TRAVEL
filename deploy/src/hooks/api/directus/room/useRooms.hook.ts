import { useRoomsLazyQuery } from '@/__generated__/directus/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import type { IDatePicker } from '@/shared/interfaces/components/elements/form/date-picker/date-picker.interface'
import { useState } from 'react'

export const useRooms = ({ page: property }: IHomePage) => {
	const [rooms, setRooms] = useState(property.rooms || [])
	const [page, setPage] = useState(1)

	const now = new Date()
	const month = now.getMonth() + 1
	const year = now.getFullYear()

	const [getMoreMutation, { loading }] = useRoomsLazyQuery({
		...APOLLO_OPTIONS,
		onCompleted: ({ rooms }) => {
			setRooms((prev) => [...prev, ...rooms])
			setPage((prev) => prev + 1)
		},
	})

	const getMore = () =>
		getMoreMutation({
			variables: {
				propertyId: property.id,
				limit: 10,
				offset: page * 10,
				year,
			},
		})

	const picker = useOutside<HTMLDivElement>()

	const [dates, setDates] = useState<IDatePicker['start'][]>([])

	return {
		year,
		month,
		dates,
		setDates,
		picker,
		getMore,
		rooms,
		isLoading: loading,
	}
}
