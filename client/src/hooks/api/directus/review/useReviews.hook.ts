import { useReviewsLazyQuery } from '@/__generated__/directus/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import type { IReviewsHook } from '@/shared/interfaces/hooks/api/directus/review/review.interface'
import { useState } from 'react'

export const useReviews = ({
	propertyId,
	reviews: initialReviews,
}: IReviewsHook) => {
	const [reviews, setReviews] = useState(initialReviews || [])
	const [page, setPage] = useState(1)

	const [getMoreMutation, { loading }] = useReviewsLazyQuery({
		...APOLLO_OPTIONS,
		onCompleted: ({ reviews }) => {
			setReviews((prev) => [...prev, ...reviews])
			setPage((prev) => prev + 1)
		},
	})

	const getMore = () =>
		getMoreMutation({
			variables: {
				propertyId,
				limit: 5,
				offset: page * 5,
			},
		})

	return {
		getMore,
		reviews,
		setReviews,
		isLoading: loading,
	}
}
