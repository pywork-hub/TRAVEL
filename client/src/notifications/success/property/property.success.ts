import toast from 'react-hot-toast'

export const PROPERTY_SUCCESS = {
	EDIT: () => toast.success('Ваш объект успешно обновлён.'),
	DELETE: () => toast.success('Ваш объект успешно удален.'),
}
