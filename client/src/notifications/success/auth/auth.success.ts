import toast from 'react-hot-toast'

export const AUTH_SUCCESS = {
	VERIFY: {
		EMAIL: () =>
			toast.success(
				'Мы отправили код подтверждения на указанную электронную почту.'
			),
		PHONE: () =>
			toast.success(
				'Мы отправили SMS-код для подтверждения на указанный номер телефона.'
			),
	},
	LOGIN: () => toast.success('Вы успешно вошли в систему.'),
	REGISTER: () =>
		toast.success('Регистрация прошла успешно. Добро пожаловать!'),
	RESET: () => toast.success('Пароль успешно сброшен. Теперь вы можете войти.'),
}
