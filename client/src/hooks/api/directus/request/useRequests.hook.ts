import { useRequestsLazyQuery } from '@/__generated__/directus/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import type { IAccountDashboard } from '@/shared/interfaces/components/screens/account/account.interface'
import { useState } from 'react'

export const useRequests = ({ dashboard }: IAccountDashboard) => {
	const [requests, setRequests] = useState(dashboard.requests || [])
	const [page, setPage] = useState(1)

	const [getMoreMutation, { loading }] = useRequestsLazyQuery({
		...APOLLO_OPTIONS,
		onCompleted: ({ requests }) => {
			setRequests((prev) => [...prev, ...requests])
			setPage((prev) => prev + 1)
		},
	})

	const getMore = () =>
		getMoreMutation({
			variables: {
				propertyId: dashboard.id,
				offset: page * 10,
			},
		})

	return {
		requests,
		isLoading: loading,
		getMore,
	}
}
