import {
	useJwtResetMutation,
	useMailerConfirmMutation,
	useMailerVerifyMutation,
	useTwilioConfirmMutation,
	useTwilioVerifyMutation,
	type JwtResetInput,
	type MailerConfirmInput,
	type TwilioConfirmInput,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { AUTH_SUCCESS } from '@/notifications/success/auth/auth.success'
import type { IAuthForm } from '@/shared/interfaces/components/templates/auth/auth.interface'
import { useEffect, useState } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const useJwtAuthReset = ({ closeForm }: IAuthForm) => {
	const {
		register,
		formState: { errors },
		handleSubmit,
		watch,
		trigger,
	} = useForm<JwtResetInput & MailerConfirmInput & TwilioConfirmInput>({
		mode: 'onSubmit',
	})

	const [isPhone, setIsPhone] = useState(true)
	const [formStep, setFormStep] = useState(1)

	const [mailerVerifyMutation, { loading: mailerVerifyLoading }] =
		useMailerVerifyMutation(APOLLO_OPTIONS)
	const [mailerConfirmMutation, { loading: mailerConfirmLoading }] =
		useMailerConfirmMutation(APOLLO_OPTIONS)
	const [twilioVerifyMutation, { loading: twilioVerifyLoading }] =
		useTwilioVerifyMutation(APOLLO_OPTIONS)
	const [twilioConfirmMutation, { loading: twilioConfirmLoading }] =
		useTwilioConfirmMutation(APOLLO_OPTIONS)
	const [resetMutation, { loading }] = useJwtResetMutation(APOLLO_OPTIONS)

	const onSubmit: SubmitHandler<
		JwtResetInput & MailerConfirmInput & TwilioConfirmInput
	> = async (input) => {
		const { email, phone, code, new_password, confirm_new_password } = input

		if (formStep === 1) {
			if (isPhone) {
				await twilioVerifyMutation({
					variables: {
						input: {
							phone,
							is_exist: true,
						},
					},
					onCompleted: () => {
						setFormStep(2)
						return AUTH_SUCCESS.VERIFY.PHONE()
					},
				})
			} else {
				await mailerVerifyMutation({
					variables: {
						input: {
							email,
							is_exist: true,
						},
					},
					onCompleted: () => {
						setFormStep(2)
						return AUTH_SUCCESS.VERIFY.EMAIL()
					},
				})
			}
		} else if (formStep === 2) {
			if (isPhone) {
				await twilioConfirmMutation({
					variables: {
						input: {
							phone,
							code,
						},
					},
					onCompleted: () => setFormStep(3),
				})
			} else {
				await mailerConfirmMutation({
					variables: {
						input: {
							email,
							code,
						},
					},
					onCompleted: () => setFormStep(3),
				})
			}
		} else {
			await resetMutation({
				variables: {
					input: {
						...(isPhone ? { phone } : { email }),
						new_password,
						confirm_new_password,
					},
				},
				onCompleted: ({ jwtReset }) => {
					closeForm()

					return AUTH_SUCCESS.RESET()
				},
			})
		}
	}

	const changeType = () => setIsPhone((prev) => !prev)

	const newPassword = watch('new_password')
	const confirmNewPassword = watch('confirm_new_password')

	useEffect(() => {
		if (newPassword || confirmNewPassword) {
			trigger(['new_password', 'confirm_new_password'])
		}
	}, [newPassword, confirmNewPassword, trigger])

	return {
		newPassword,
		confirmNewPassword,
		handleSubmit,
		register,
		errors,
		isPhone,
		formStep,
		isLoading:
			loading ||
			mailerVerifyLoading ||
			mailerConfirmLoading ||
			twilioVerifyLoading ||
			twilioConfirmLoading,
		changeType,
		onSubmit,
	}
}
