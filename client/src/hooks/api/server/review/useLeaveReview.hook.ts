import {
	type LeaveReviewInput,
	useLeaveReviewMutation,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import { REVIEW_SUCCESS } from '@/notifications/success/review/review.success'
import type { IId } from '@/shared/interfaces/common/id/id.interface'
import { type SubmitHandler, useForm } from 'react-hook-form'

export const useLeaveReview = ({ id }: IId) => {
	const state = useOutside<HTMLDivElement>()

	const {
		control,
		register,
		formState: { errors },
		handleSubmit,
		reset,
	} = useForm<LeaveReviewInput>({
		mode: 'onSubmit',
		defaultValues: {
			property_id: id,
		},
	})

	const [leaveReviewMutation, { loading }] = useLeaveReviewMutation({
		...APOLLO_OPTIONS,
		onCompleted: ({ leaveReview }) => {
			if (leaveReview) {
				state.toggle()
				reset()

				return REVIEW_SUCCESS.LEAVE()
			}
		},
	})

	const onSubmit: SubmitHandler<LeaveReviewInput> = async (input) =>
		leaveReviewMutation({
			variables: {
				input,
			},
		})

	return {
		state,
		form: {
			control,
			register,
			errors,
			handleSubmit,
			onSubmit,
			isLoading: loading,
		},
	}
}
