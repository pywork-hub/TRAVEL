export const ACCOUNT_EDIT_PROFILE_BASE = {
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
	MAX: {
		PLACEHOLDER: 'Max',
		VALIDATIONS: {
			REGEX: 'Пожалуйста, укажите корректный номер Max.',
		},
	},
	WHATSAPP: {
		PLACEHOLDER: 'Whatsapp',
		VALIDATIONS: {
			REGEX: 'Пожалуйста, укажите корректный номер WhatsApp.',
		},
	},
	TELEGRAM: {
		PLACEHOLDER: 'Telegram',
		VALIDATIONS: {
			REGEX: 'Пожалуйста, укажите корректный контакт Telegram.',
		},
	},
	WEBSITE: {
		PLACEHOLDER: 'Сайт',
		VALIDATIONS: {
			REGEX: 'Пожалуйста, укажите корректный URL (https://).',
		},
	},
}
