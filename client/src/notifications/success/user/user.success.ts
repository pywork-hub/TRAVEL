import toast from 'react-hot-toast'

export const USER_SUCCESS = {
	LEAVE_COMPLAINT: () =>
		toast.success(
			'Жалоба успешно отправлена на модерацию. Мы рассмотрим её в ближайшее время.'
		),
}
