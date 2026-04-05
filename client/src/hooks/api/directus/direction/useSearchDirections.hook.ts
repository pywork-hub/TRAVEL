import { useSearchDirectionsLazyQuery } from '@/__generated__/directus/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import type { ISearchTerm } from '@/shared/interfaces/common/query/query.interface'
import { useState } from 'react'

export const useSearchDirections = ({ searchTerm }: ISearchTerm) => {
	const [directions, setDirections] = useState<any[]>([])

	const [getDirectionsMutation, { loading }] = useSearchDirectionsLazyQuery({
		...APOLLO_OPTIONS,
		onCompleted: ({ directions }) => setDirections(directions),
	})

	return {
		getDirectionsMutation,
		directions,
		isLoading: loading,
	}
}
