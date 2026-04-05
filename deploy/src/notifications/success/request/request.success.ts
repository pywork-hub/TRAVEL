import toast from 'react-hot-toast'

export const REQUEST_SUCCESS = {
	LEAVE: () =>
		toast.success(
			'Ваша заявка успешно отправлена владельцу. Он свяжется с вами в ближайшее время.'
		),
}
