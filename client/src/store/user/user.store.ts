import type { IUserStore } from '@/shared/interfaces/store/user/user.interface'
import { create } from 'zustand'

export const useUserStore = create<IUserStore>((set, get) => ({
	user: null,
	isLoading: true,
	setUser: (user) =>
		set({
			user,
			isLoading: false,
		}),
	isExist: (propertyId: number): boolean => {
		const { user } = get()

		if (!user) return false

		return user.favorites.includes(propertyId)
	},
}))
