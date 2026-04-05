import { useFavoritePropertiesLazyQuery } from '@/__generated__/directus/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useUserStore } from '@/store/user/user.store'
import { useEffect, useState } from 'react'

export const useFavoriteProperties = () => {
	const { user } = useUserStore()

	const now = new Date()
	const month = now.getMonth() + 1
	const year = now.getFullYear()

	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const [properties, setProperties] = useState<any[]>([])
	const [isLoading, setIsLoading] = useState(false)

	const [getProperties] = useFavoritePropertiesLazyQuery({
		...APOLLO_OPTIONS,
		onCompleted: ({ properties }) => {
			setProperties(properties)
			setIsLoading(false)
		},
		onError: () => setIsLoading(false),
	})

	useEffect(() => {
		if (user && user.favorites.length > 0) {
			setIsLoading(true)
			getProperties({
				variables: {
					ids: user?.favorites.map((id) => id),
					year,
					month,
					now: moscow as any,
				},
			})
		}
	}, [user])

	return {
		isLoading,
		properties,
	}
}
