import toast from 'react-hot-toast'

export const PROPERTY_ERROR = {
	FAVORITE_LIMIT: () => {
		toast.error('Нельзя добавить более 50 объектов в избранное.')
	},
}
