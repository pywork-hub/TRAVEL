'use client'

import { useToggleFavoriteProperty } from '@/hooks/api/server/property/useToggleFavoriteProperty.hook'
import type { IFavorite } from '@/shared/interfaces/components/elements/favorite/favorite.interface'
import type { FC } from 'react'
import Loader from '../loader/Loader'

const Favorite: FC<IFavorite> = ({
	className,
	loaderClassName,
	children,
	propertyId,
	user,
	setUser,
}) => {
	const { toggle, isLoading } = useToggleFavoriteProperty({ user, setUser })

	return (
		<button
			type="button"
			className={className}
			onClick={() => toggle(propertyId)}
		>
			{isLoading ? <Loader className={loaderClassName} /> : children}
		</button>
	)
}

export default Favorite
