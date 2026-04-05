import type { RoomFragment } from '@/__generated__/directus/output'
import {
	type LeaveWebsiteRequestInput,
	useLeaveRequestMutation,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import { REQUEST_SUCCESS } from '@/notifications/success/request/request.success'
import type { ILeaveRequestHook } from '@/shared/interfaces/hooks/api/server/request/request.interface'
import { useEffect, useState } from 'react'
import { type SubmitHandler, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'

export const useLeaveRequest = ({
	subdomain,
	dates,
	setDates,
}: ILeaveRequestHook) => {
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
		setValue,
	} = useForm<LeaveWebsiteRequestInput>({
		mode: 'onSubmit',
	})

	const [leaveRequestMutation, { loading }] = useLeaveRequestMutation({
		...APOLLO_OPTIONS,
		onCompleted: ({ leaveWebsiteRequest }) => {
			if (leaveWebsiteRequest) {
				state.toggle()
				reset()

				return REQUEST_SUCCESS.LEAVE()
			}
		},
	})

	const onSubmit: SubmitHandler<LeaveWebsiteRequestInput> = async (input) => {
		if (!input.entry_date || !input.entry_date || !input.name || !input.phone) {
			toast.error('Пожалуйста, заполните все обязательные поля.')
			return
		}

		leaveRequestMutation({
			variables: {
				input: {
					...input,
					guests_count: input.guests_count,
					...(roomState?.room?.id && {
						room_id: +roomState.room.id,
					}),
					website_subdomain: subdomain,
					entry_date: entryDate,
					exit_date: exitDate,
				},
			},
		})
	}

	useEffect(() => {
		if (startDate) {
			setValue('entry_date', entryDate)
			setValue('exit_date', exitDate)
		}

		if (roomState?.room && startDate) {
			setValue('room_id', +roomState.room.id)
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
