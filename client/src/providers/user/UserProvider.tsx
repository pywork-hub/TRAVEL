import { useCurrentUserLazyQuery } from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import type { IUserIsAuthenticated } from '@/shared/interfaces/store/user/user.interface'
import { useUserStore } from '@/store/user/user.store'
import { useEffect } from 'react'

export default function UserProvider({
	isAuthenticated,
}: IUserIsAuthenticated) {
	const { setUser } = useUserStore()

	const [getCurrentUser] = useCurrentUserLazyQuery({
		...APOLLO_OPTIONS,
		onCompleted: ({ currentUser }) => setUser(currentUser),
		onError: () => setUser(null),
	})

	useEffect(() => {
		if (isAuthenticated) {
			getCurrentUser()
		} else {
			setUser(null)
		}
	}, [isAuthenticated])

	return null
}
