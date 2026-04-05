import {
	type AccountDashboardQuery,
	type Properties_Filter,
	useAccountDashboardLazyQuery,
} from '@/__generated__/directus/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useUserStore } from '@/store/user/user.store'
import { useEffect, useState } from 'react'

export const useAccountDashboard = () => {
	const [isFirstLoading, setIsFirstLoading] = useState(true)

	const [{ dashboard, properties }, setState] = useState<{
		dashboard: AccountDashboardQuery['dashboard'][0] | null
		properties: AccountDashboardQuery['properties']
	}>({
		dashboard: null,
		properties: [],
	})

	const { user } = useUserStore()

	const now = new Date()
	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const year = moscow.getFullYear()
	const month = moscow.getMonth() + 1
	const day = moscow.getDate()

	const [getDashboardMutation] = useAccountDashboardLazyQuery(APOLLO_OPTIONS)

	const onProperty = (id: string) => {
		const filter = {
			owner: { email: { _eq: user?.email } },
			id: { _eq: id },
		} as Properties_Filter

		getDashboardMutation({
			variables: {
				userEmail: user!.email,
				filter,
				year,
				month,
				day,
			},
			onCompleted: ({ dashboard, properties }) =>
				setState({
					dashboard: dashboard[0],
					properties,
				}),
		})
	}

	useEffect(() => {
		if (!user) {
			return
		}

		const filter = {
			owner: { email: { _eq: user?.email } },
		} as Properties_Filter

		getDashboardMutation({
			variables: {
				userEmail: user.email,
				filter,
				year,
				month,
				day,
			},
			onCompleted: ({ dashboard, properties }) => {
				setState({
					dashboard: dashboard?.[0] || null,
					properties: properties,
				})
				setIsFirstLoading(false)
			},
		})
	}, [user])

	const onRefetch = () =>
		getDashboardMutation({
			variables: {
				filter: {
					owner: { email: { _eq: user?.email } },
				} as any,
				userEmail: user?.email as any,
				year,
				month,
				day,
			},
			onCompleted: ({ dashboard, properties }) => {
				setState({
					dashboard: dashboard?.[0] || null,
					properties: properties,
				})
			},
		})

	return {
		isFirstLoading,
		user,
		dashboard,
		properties,
		onProperty,
		onRefetch,
	}
}
