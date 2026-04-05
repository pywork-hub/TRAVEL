import {
	useJwtLoginMutation,
	type JwtLoginInput,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { AUTH_SUCCESS } from '@/notifications/success/auth/auth.success'
import type { IAuthForm } from '@/shared/interfaces/components/templates/auth/auth.interface'
import { useUserStore } from '@/store/user/user.store'
import { useState } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const useJwtAuthLogin = ({ closeForm }: IAuthForm) => {
	const {
		register,
		formState: { errors },
		handleSubmit,
	} = useForm<JwtLoginInput>({
		mode: 'onSubmit',
		defaultValues: {
			is_remember: true,
		},
	})

	const { setUser } = useUserStore()

	const [isPhone, setIsPhone] = useState(true)

	const [loginMutation, { loading }] = useJwtLoginMutation(APOLLO_OPTIONS)

	const onSubmit: SubmitHandler<JwtLoginInput> = async (input) => {
		const { email, phone, password, is_remember } = input

		await loginMutation({
			variables: {
				input: {
					...(isPhone ? { phone } : { email }),
					password,
					is_remember,
				},
			},
			onCompleted: ({ jwtLogin }) => {
				setUser(jwtLogin)
				closeForm()

				return AUTH_SUCCESS.LOGIN()
			},
		})
	}

	const changeType = () => {
		setIsPhone((prev) => !prev)
	}

	return {
		handleSubmit,
		register,
		errors,
		isPhone,
		isLoading: loading,
		changeType,
		onSubmit,
	}
}
