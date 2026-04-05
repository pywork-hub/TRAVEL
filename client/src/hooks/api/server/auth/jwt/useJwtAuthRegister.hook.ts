import {
	useAuthVerifyMutation,
	useJwtRegisterMutation,
	type JwtRegisterInput,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { AUTH_SUCCESS } from '@/notifications/success/auth/auth.success'
import type { IAuthForm } from '@/shared/interfaces/components/templates/auth/auth.interface'
import { useUserStore } from '@/store/user/user.store'
import { useEffect, useState } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const useJwtAuthRegister = ({ closeForm }: IAuthForm) => {
	const {
		register,
		formState: { errors },
		handleSubmit,
		watch,
		trigger,
	} = useForm<JwtRegisterInput>({
		mode: 'onSubmit',
		defaultValues: {
			is_remember: true,
		},
	})

	const { setUser } = useUserStore()

	const [isVerification, setIsVerification] = useState(false)

	const [authVerifyMutation, { loading: authVerifyLoading }] =
		useAuthVerifyMutation(APOLLO_OPTIONS)
	const [registerMutation, { loading }] = useJwtRegisterMutation(APOLLO_OPTIONS)

	const onSubmit: SubmitHandler<JwtRegisterInput> = async (input) => {
		const {
			first_name,
			last_name,
			email,
			phone,
			email_code,
			phone_code,
			password,
			confirm_password,
			is_remember,
		} = input

		if (!isVerification) {
			await authVerifyMutation({
				variables: {
					mailer: {
						email,
						is_unique: true,
					},
					twilio: {
						phone,
						is_unique: true,
					},
				},
				onCompleted: () => setIsVerification(true),
			})
		} else {
			await registerMutation({
				variables: {
					input: {
						first_name,
						last_name,
						email,
						phone,
						password,
						confirm_password,
						is_remember,
						email_code,
						phone_code,
					},
				},
				onCompleted: ({ jwtRegister }) => {
					setUser(jwtRegister)
					closeForm()

					return AUTH_SUCCESS.REGISTER()
				},
			})
		}
	}

	const password = watch('password')
	const confirmPassword = watch('confirm_password')

	useEffect(() => {
		if (password || confirmPassword) {
			trigger(['password', 'confirm_password'])
		}
	}, [password, confirmPassword, trigger])

	return {
		password,
		confirmPassword,
		handleSubmit,
		register,
		errors,
		isVerification,
		isLoading: loading || authVerifyLoading,
		onSubmit,
	}
}
