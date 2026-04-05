import { useToggleFavoritePropertyMutation } from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { PROPERTY_ERROR } from '@/notifications/error/property/property.error'
import type { IUserStoreState } from '@/shared/interfaces/store/user/user.interface'

export const useToggleFavoriteProperty = ({
	user,
	setUser,
}: IUserStoreState) => {
	const [toggleMutation, { loading }] = useToggleFavoritePropertyMutation({
		...APOLLO_OPTIONS,
		onCompleted: ({ toggleFavoriteProperty }) => {
			if (!user) return

			const isAlreadyFavorite = user.favorites.includes(toggleFavoriteProperty)

			setUser({
				...user,
				favorites: isAlreadyFavorite
					? user.favorites.filter((id) => id !== toggleFavoriteProperty)
					: [...(user.favorites || []), toggleFavoriteProperty],
			})
		},
	})

	const toggle = (propertyId: number) => {
		if (!user) return

		if (user.favorites.length >= 50) {
			return PROPERTY_ERROR.FAVORITE_LIMIT()
		}

		toggleMutation({
			variables: {
				propertyId,
			},
		})
	}

	return {
		user,
		toggle,
		isLoading: loading,
	}
}
