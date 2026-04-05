'use client'

import { useLogout } from '@/hooks/api/server/auth/logout/useLogout.hook'
import type { ILogout } from '@/shared/interfaces/components/elements/logout/logout.interface'
import type { FC } from 'react'
import Loader from '../loader/Loader'

const Logout: FC<ILogout> = ({ className, loaderClassName, children }) => {
	const { onLogout, isLoading } = useLogout()

	return isLoading ? (
		<div className={className}>
			<Loader className={loaderClassName} />
		</div>
	) : (
		<button type="button" className={className} onClick={onLogout}>
			{children}
		</button>
	)
}

export default Logout
