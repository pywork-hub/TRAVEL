import { useLogoutMutation } from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { PUBLIC_ROUTE } from '@/base/route/route.base'
import { useUserStore } from '@/store/user/user.store'

export const useLogout = () => {
	const { setUser } = useUserStore()

	const [logoutMutation, { loading }] = useLogoutMutation({
		...APOLLO_OPTIONS,
		onCompleted: ({ logout }) => {
			if (logout) {
				setUser(null)
				window.location.replace(PUBLIC_ROUTE.HOME)
			}
		},
	})

	const onLogout = () => logoutMutation()

	return {
		onLogout,
		isLoading: loading,
	}
}
