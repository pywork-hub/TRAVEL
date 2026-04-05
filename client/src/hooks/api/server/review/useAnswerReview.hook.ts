import { AccountReviewsQuery } from '@/__generated__/directus/output'
import {
	useAnswerReviewMutation,
	type AnswerReviewInput,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useState, type Dispatch, type SetStateAction } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const useAnswerReview = (
	setState: Dispatch<
		SetStateAction<{
			dashboard: AccountReviewsQuery['dashboard'][0] | null
			properties: AccountReviewsQuery['properties']
		}>
	>
) => {
	const {
		control,
		register,
		formState: { errors },
		handleSubmit,
		reset,
	} = useForm<AnswerReviewInput>({
		mode: 'onSubmit',
	})

	const [reviewId, setReviewId] = useState<string>()

	const [answerReviewMutation, { loading }] = useAnswerReviewMutation({
		...APOLLO_OPTIONS,
		onCompleted: ({ answerReview }) => {
			setState((prev) => {
				if (!prev.dashboard) return prev

				return {
					...prev,
					dashboard: {
						...prev.dashboard,
						reviews: prev.dashboard.reviews
							? prev.dashboard.reviews.map((r) =>
									r.id === reviewId ? { ...r, reply: answerReview } : r
							  )
							: [],
					},
				}
			})

			reset()
		},
	})

	const onSubmit: SubmitHandler<AnswerReviewInput> = async (input) => {
		if (!reviewId) {
			return
		}

		answerReviewMutation({
			variables: {
				input: {
					review_id: +reviewId,
					comment: input.comment,
				},
			},
		})
	}

	return {
		reviewId,
		setReviewId,
		isAnswerLoading: loading,
		form: {
			control,
			register,
			errors,
			handleSubmit,
			onSubmit,
			reset
		},
	}
}
