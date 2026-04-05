import type { CurrentUser } from '@/__generated__/server/output'

export interface IUserIsAuthenticated {
	isAuthenticated: boolean
}

export interface IUserStoreState {
	user: CurrentUser | null
	setUser: (isUser: CurrentUser | null) => void
}

export interface IUserStoreUserExist {
	user: CurrentUser
}

export interface IUserStoreExist {
	isExist: (propertyId: number) => boolean
}

export interface IUserStore extends IUserStoreState, IUserStoreExist {
	isLoading?: boolean
}
