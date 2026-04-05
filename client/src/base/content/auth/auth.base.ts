export const AUTH_BASE = {
	HEADING: {
		login: 'Войти в систему',
		register: 'Регистрация',
		reset: 'Сбросить пароль',
	},
	LABEL: {
		login: 'Нет аккаунта?',
		register: 'Уже есть аккаунт?',
		reset: 'Вспомнили пароль?',
	},
	FIELDS: {
		FIRST_NAME: {
			PLACEHOLDER: 'Имя',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, введите ваше имя.',
				MAX_LENGTH: 'Имя не должно превышать 100 символов.',
			},
		},
		LAST_NAME: {
			PLACEHOLDER: 'Фамилия',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, введите вашу фамилию.',
				MAX_LENGTH: 'Фамилия не должна превышать 100 символов.',
			},
		},
		EMAIL: {
			PLACEHOLDER: 'Электронная почта',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, введите адрес электронной почты.',
				REGEX:
					'Пожалуйста, введите корректный формат адреса электронной почты.',
			},
		},
		PHONE: {
			PLACEHOLDER: 'Номер телефона',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, введите номер телефона.',
				REGEX: 'Пожалуйста, введите корректный формат для номера телефона.',
			},
		},
		PASSWORD: {
			PLACEHOLDER: {
				DEFAULT: 'Пароль',
				CONFIRM: 'Подтвердите пароль',
				NEW: 'Новый пароль',
				NEW_CONFIRM: 'Подтвердите новый пароль',
			},
			VALIDATIONS: {
				REQUIRED: {
					DEFAULT: 'Пожалуйста, введите пароль.',
					CONFIRM: 'Пожалуйста, подтвердите пароль.',
					NEW: 'Пожалуйста, введите новый пароль.',
					NEW_CONFIRM: 'Пожалуйста, подтвердите новый пароль.',
				},
				MIN_LENGTH: 'Пароль должен содержать не менее 6 символов.',
				MAX_LENGTH: 'Пароль не должен превышать 30 символов.',
				MISMATCH: 'Пароли не совпадают.',
			},
		},
		CONFIRM_PASSWORD: {
			PLACEHOLDER: 'Подтвердите пароль',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, введите пароль.',
				MIN_LENGTH: 'Пароль должен содержать не менее 6 символов.',
				MAX_LENGTH: 'Пароль не должен превышать 30 символов.',
				MISMATCH: 'Пароли не совпадают.',
			},
		},
		IS_REMEMBER: 'Запомнить данные',
		TWILIO_VERIFICATION_CODE: {
			EMAIL: {
				PLACEHOLDER: 'Код из письма',
				VALIDATIONS: {
					REQUIRED:
						'Пожалуйста, введите код, отправленный на вашу электронную почту.',
					REGEX: 'Код должен состоять из 6 цифр.',
				},
			},
			PHONE: {
				PLACEHOLDER: 'Код из SMS',
				VALIDATIONS: {
					REQUIRED:
						'Пожалуйста, введите код из SMS, отправленный на ваш номер телефона.',
					REGEX: 'Код должен состоять из 6 цифр.',
				},
			},
		},
	},
}
