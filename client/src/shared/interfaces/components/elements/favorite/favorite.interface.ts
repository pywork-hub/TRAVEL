import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { IUserStoreState } from '@/shared/interfaces/store/user/user.interface'
import type { PropsWithChildren } from 'react'

export interface IFavorite
	extends IUserStoreState,
		PropsWithChildren<IClassName> {
	loaderClassName?: string
	propertyId: number
}
