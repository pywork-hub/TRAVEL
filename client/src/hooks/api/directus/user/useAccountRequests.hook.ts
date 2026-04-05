import {
	type AccountRequestsQuery,
	useAccountRequestsLazyQuery,
} from '@/__generated__/directus/output'
import { useChangeRequestStatusMutation } from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useUserStore } from '@/store/user/user.store'
import { useEffect, useState } from 'react'

export const useAccountRequests = () => {
	const [tab, setTab] = useState('published')
	const [isFirstLoading, setIsFirstLoading] = useState(true)

	const [catalog, setCatalog] = useState<AccountRequestsQuery>({
		requests: [],
		allRequests: [],
	})

	const [page, setPage] = useState(0)

	const { user } = useUserStore()

	const [getRequestsMutation, { loading: isRequestsLoading }] =
		useAccountRequestsLazyQuery(APOLLO_OPTIONS)

	const [changeRequestStatusMutation, { loading: isStatusLoading }] =
		useChangeRequestStatusMutation(APOLLO_OPTIONS)

	const onTab = (status: string) => {
		setTab(status)
		setPage(0)

		getRequestsMutation({
			variables: {
				userPhone: user!.phone,
				status,
				offset: 0,
			},
			onCompleted: ({ requests, allRequests }) =>
				setCatalog({
					requests: requests || [],
					allRequests: allRequests || [],
				}),
		})
	}

	const onStatus = (requestId: string, status: string) => {
		changeRequestStatusMutation({
			variables: {
				input: {
					request_id: +requestId,
					status,
				},
			},
			onCompleted: () =>
				getRequestsMutation({
					variables: {
						userPhone: user!.phone,
						status: tab,
						offset: page * 10,
					},
					onCompleted: ({ requests, allRequests }) =>
						setCatalog({
							requests: requests || [],
							allRequests: allRequests || [],
						}),
				}),
		})
	}

	const getMore = () => {
		setPage((prev) => prev + 1)

		getRequestsMutation({
			variables: {
				userPhone: user!.phone,
				status: tab,
				offset: page * 10,
			},
			onCompleted: ({ requests, allRequests }) =>
				setCatalog((prev) => ({
					requests: [...prev.requests, ...requests],
					allRequests: allRequests || [],
				})),
		})
	}

	useEffect(() => {
		if (!user) {
			return
		}

		getRequestsMutation({
			variables: {
				userPhone: user!.phone,
				status: tab,
				offset: 0,
			},
			onCompleted: ({ requests, allRequests }) => {
				setCatalog({
					requests: requests || [],
					allRequests: allRequests || [],
				})
				setIsFirstLoading(false)
			},
		})
	}, [user])

	return {
		tab,
		user,
		catalog,
		isRequestsLoading,
		isStatusLoading,
		isFirstLoading,
		onTab,
		getMore,
		onStatus,
	}
}
