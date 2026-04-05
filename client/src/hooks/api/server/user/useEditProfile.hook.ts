import {
	useEditProfileMutation,
	useEditUserLazyQuery,
	type EditProfileInput,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import { useUserStore } from '@/store/user/user.store'
import { useState } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const useEditProfile = () => {
	const {
		register,
		formState: { errors },
		handleSubmit,
		setValue,
		watch,
	} = useForm<EditProfileInput>({
		mode: 'onSubmit',
	})

	const outside = useOutside<HTMLDivElement>()

	const [isUserQueried, setIsUserQueried] = useState(false)

	const [getUser] = useEditUserLazyQuery({
		...APOLLO_OPTIONS,
		onCompleted: ({ editUser }) => {
			Object.entries(editUser).forEach(([key, value]) => {
				if (key === 'avatar' && (value as any)?.filename_disk) {
					setValue('old_avatar', (value as any).filename_disk)
				} else {
					setValue(key as any, value)
				}
			})

			setIsUserQueried(true)
		},
	})

	const { user, setUser } = useUserStore()

	const [editProfileMutation, { loading }] = useEditProfileMutation({
		...APOLLO_OPTIONS,
		onCompleted: ({ editProfile }) => {
			if (editProfile && user) {
				outside.toggle()

				setUser({
					...user,
					first_name: editProfile.first_name,
					last_name: editProfile.last_name,
					avatar: {
						filename_disk: editProfile.avatar.filename_disk,
					},
				})
			}
		},
	})

	const onSubmit: SubmitHandler<EditProfileInput> = async (input) => {
		await editProfileMutation({
			variables: {
				input,
			},
		})
	}

	const oldAvatarPath = watch('old_avatar')
	const newAvatar = watch('new_avatar')

	const newAvatarPath = newAvatar ? URL.createObjectURL(newAvatar) : null

	return {
		getUser,
		isUserQueried,
		outside,
		form: {
			oldAvatarPath,
			newAvatarPath,
			setValue,
			register,
			errors,
			handleSubmit,
			onSubmit,
			isLoading: loading,
		},
	}
}
