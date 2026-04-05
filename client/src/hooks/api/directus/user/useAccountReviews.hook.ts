import {
	useAccountReviewsLazyQuery,
	useReviewsLazyQuery,
	type AccountReviewsQuery,
	type Properties_Filter,
} from '@/__generated__/directus/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useUserStore } from '@/store/user/user.store'
import { useEffect, useState } from 'react'

export const useAccountReviews = () => {
	const [{ dashboard, properties }, setState] = useState<{
		dashboard: AccountReviewsQuery['dashboard'][0] | null
		properties: AccountReviewsQuery['properties']
	}>({
		dashboard: null,
		properties: [],
	})

	const [isFirstLoading, setIsFirstLoading] = useState(true)
	const [page, setPage] = useState(1)

	const { user } = useUserStore()

	const [getReviewsMutation] = useAccountReviewsLazyQuery(APOLLO_OPTIONS)
	const [getMoreReviewsMutation, { loading: isReviewsLoading }] =
		useReviewsLazyQuery(APOLLO_OPTIONS)

	const getMore = () => {
		setPage((prev) => prev + 1)

		getMoreReviewsMutation({
			variables: {
				propertyId: dashboard?.id,
				limit: 10,
				offset: page * 10,
			},
			onCompleted: ({ reviews }) =>
				setState((prev) => ({
					dashboard: prev.dashboard
						? {
								...prev.dashboard,
								reviews: [...(prev.dashboard.reviews ?? []), ...reviews],
						  }
						: prev.dashboard,
					properties: prev.properties,
				})),
		})
	}

	const onProperty = (id: string) => {
		const filter = {
			owner: { email: { _eq: user?.email } },
			id: { _eq: id },
		} as Properties_Filter

		setPage(0)
		getReviewsMutation({
			variables: {
				userEmail: user!.email,
				filter,
				offset: 0,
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

		setPage(0)
		getReviewsMutation({
			variables: {
				filter,
				userEmail: user.email,
				offset: 0,
			},
			onCompleted: ({ dashboard, properties }) => {
				setState({
					dashboard: dashboard[0],
					properties,
				})
				setIsFirstLoading(false)
			},
		})
	}, [user])

	return {
		dashboard,
		setState,
		properties,
		user,
		isFirstLoading,
		isReviewsLoading,
		getMore,
		onProperty,
	}
}
