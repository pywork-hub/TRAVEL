import toast from 'react-hot-toast'

export const REVIEW_SUCCESS = {
	LEAVE: () =>
		toast.success(
			'Ваш отзыв успешно отправлен на модерацию. После одобрения он появится на странице.'
		),
}
