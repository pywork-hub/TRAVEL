import {
	type LeaveComplaintInput,
	useLeaveComplaintMutation,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import { USER_SUCCESS } from '@/notifications/success/user/user.success'
import { type SubmitHandler, useForm } from 'react-hook-form'

export const useLeaveComplaint = () => {
	const state = useOutside<HTMLDivElement>()

	const {
		register,
		formState: { errors },
		handleSubmit,
		reset,
	} = useForm<LeaveComplaintInput>({
		mode: 'onSubmit',
	})

	const [leaveComplaintMutation, { loading }] = useLeaveComplaintMutation({
		...APOLLO_OPTIONS,
		onCompleted: ({ leaveComplaint }) => {
			if (leaveComplaint) {
				state.toggle()
				reset()

				return USER_SUCCESS.LEAVE_COMPLAINT()
			}
		},
	})

	const onSubmit: SubmitHandler<LeaveComplaintInput> = async (input) =>
		leaveComplaintMutation({
			variables: {
				input,
			},
		})

	return {
		state,
		form: {
			register,
			errors,
			handleSubmit,
			onSubmit,
			isLoading: loading,
		},
	}
}
