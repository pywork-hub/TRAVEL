import { useRoomsLazyQuery } from '@/__generated__/directus/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useAuth } from '@/hooks/components/templates/auth/useAuth.hook'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'
import { IDatePicker } from '@/shared/interfaces/components/elements/form/date-picker/date-picker.interface'
import { useUserStore } from '@/store/user/user.store'
import { useState } from 'react'

export const useRooms = ({ property }: ICurrentProperty) => {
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

	const { user } = useUserStore()
	const authForm = useAuth({ initialType: 'login' })

	const [dates, setDates] = useState<IDatePicker['start'][]>([])

	return {
		isAuthenticated: !!user,
		year,
		month,
		dates,
		setDates,
		authForm,
		picker,
		getMore,
		rooms,
		isLoading: loading,
	}
}
