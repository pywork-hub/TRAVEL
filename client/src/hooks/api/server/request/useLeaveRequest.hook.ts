import type { RoomFragment } from '@/__generated__/directus/output'
import {
	type LeaveRequestInput,
	useLeaveRequestMutation,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import { REQUEST_SUCCESS } from '@/notifications/success/request/request.success'
import type { ILeaveRequestHook } from '@/shared/interfaces/hooks/api/server/request/request.interface'
import { useEffect, useState } from 'react'
import { type SubmitHandler, useForm } from 'react-hook-form'

export const useLeaveRequest = ({ dates, setDates }: ILeaveRequestHook) => {
	const state = useOutside<HTMLDivElement>()

	const [roomState, setRoomState] = useState<{
		isShow: boolean
		room: RoomFragment | null
	}>()

	const startDate = dates?.[0]
	const endDate = dates?.[1] || startDate

	const entryDate = `${startDate?.year}-${startDate?.month}-${startDate?.day}`
	const exitDate = `${endDate?.year}-${endDate?.month}-${endDate?.day}`

	const {
		control,
		register,
		formState: { errors },
		handleSubmit,
		reset,
		resetField,
		setValue,
	} = useForm<LeaveRequestInput>({
		mode: 'onSubmit',
		defaultValues: {
			...(roomState?.room?.id && {
				room_id: +roomState.room.id,
			}),
			entry_date: entryDate,
			exit_date: exitDate,
		},
	})

	const [leaveRequestMutation, { loading }] = useLeaveRequestMutation({
		...APOLLO_OPTIONS,
		onCompleted: ({ leaveRequest }) => {
			if (leaveRequest) {
				state.toggle()
				setValue('guests_count', '1')
				resetField('comment')

				return REQUEST_SUCCESS.LEAVE()
			}
		},
	})

	const onSubmit: SubmitHandler<LeaveRequestInput> = async (input) =>
		leaveRequestMutation({
			variables: {
				input,
			},
		})

	useEffect(() => {
		if (roomState?.room && startDate) {
			setValue('room_id', +roomState.room.id)
			setValue('entry_date', entryDate)
			setValue('exit_date', exitDate)
		}
	}, [roomState?.room, startDate, endDate])

	return {
		roomState,
		setRoomState,
		dates,
		setDates,
		state,
		form: {
			control,
			reset,
			register,
			errors,
			handleSubmit,
			onSubmit,
			isLoading: loading,
		},
	}
}
