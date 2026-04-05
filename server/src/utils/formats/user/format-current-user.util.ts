export const formatCurrentUser = (user: any) => {
	return {
		...user,
		phone: user?.phone,
		avatar: user?.directus_files,
		favorites:
			user?.favorites?.length > 0
				? user.favorites.map(({ properties_id }) => properties_id)
				: [],
	}
}
