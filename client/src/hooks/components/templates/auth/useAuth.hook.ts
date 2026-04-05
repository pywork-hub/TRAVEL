import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import type { IAuthHook } from '@/shared/interfaces/hooks/components/templates/auth/auth.interface'
import { useState } from 'react'

export const useAuth = ({ initialType }: IAuthHook) => {
	const [type, setType] = useState(initialType)

	const { isShow, ...rest } = useOutside<HTMLDivElement>()

	return {
		isShow,
		auth: {
			type,
			setType,
			...rest,
		},
	}
}
