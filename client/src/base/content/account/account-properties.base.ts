import type { ISelectOption } from '@/shared/interfaces/components/elements/form/select/select.interface'

export const ACCOUNT_EDIT_PROPERTY_BASE = {
	SEO: {
		TITLE: {
			PLACEHOLDER: 'SEO заголовок',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, введите SEO заголовок.',
			},
		},
		DESCRIPTION: {
			PLACEHOLDER: 'SEO описание',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, введите SEO описание.',
				MIN_LENGTH: 'SEO описание должно содержать не менее 80 символов.',
				MAX_LENGTH: 'SEO описание не должно превышать 160 символов.',
			},
		},
	},
	ROOM: {
		NAME: {
			PLACEHOLDER: 'Название комнаты',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, введите название комнаты.',
			},
		},
		GUESTS_COUNT: {
			PLACEHOLDER: 'Количество гостей',
			VALIDATIONS: {
				REQUIRED: 'Укажите количество гостей.',
				MIN: 'Количество гостей не может быть меньше 1.',
				MAX: 'Количество гостей не может превышать 10.',
			},
		},
		ROOMS_COUNT: {
			PLACEHOLDER: 'Количество комнат',
			VALIDATIONS: {
				REQUIRED: 'Укажите количество комнат.',
				MIN: 'Количество комнат не может быть меньше 1.',
				MAX: 'Количество комнат не может превышать 10.',
			},
		},
		EXTRA_BEDS_COUNT: {
			PLACEHOLDER: 'Количество дополнительных мест',
			VALIDATIONS: {
				REQUIRED: 'Укажите количество дополнительных мест.',
				MIN: 'Количество дополнительных мест не может быть меньше 1.',
				MAX: 'Количество дополнительных мест не может превышать 5.',
			},
		},
		AREA: {
			PLACEHOLDER: 'Площадь (м²)',
			VALIDATIONS: {
				REQUIRED: 'Укажите площадь комнаты.',
				MIN: 'Площадь не может быть меньше 1 м².',
				MAX: 'Площадь не может превышать 100 000 м².',
			},
		},
		FILE: {
			LABEL: 'Изображение',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, выберите изображение комнаты.',
			},
		},
		BEDS: {
			COUNT: {
				PLACEHOLDER: 'Количество',
				VALIDATIONS: {
					REQUIRED: 'Укажите количество кроватей.',
					MIN: 'Количество не может быть меньше 1.',
					MAX: 'Количество не может превышать 20.',
				},
			},
			BED: {
				LABEL: 'Тип кровати',
				VALIDATIONS: {
					REQUIRED: 'Пожалуйста, выберите тип кровати.',
				},
			},
		},
	},
	NAME: {
		PLACEHOLDER: 'Название объекта',
		VALIDATIONS: {
			REQUIRED: 'Пожалуйста, введите название объекта.',
		},
	},
	DESCRIPTION: {
		PLACEHOLDER: 'Описание объекта',
		VALIDATIONS: {
			REQUIRED: 'Пожалуйста, введите описание объекта.',
			MIN_LENGTH: 'Описание должно содержать не менее 100 символов.',
			MAX_LENGTH: 'Описание не должно превышать 300 символов.',
		},
	},
	LOCATION: {
		PLACEHOLDER: 'Адрес объекта',
		VALIDATIONS: {
			REQUIRED: 'Пожалуйста, введите адрес объекта.',
		},
	},
	ARRIVAL: {
		LABEL: 'Время заезда',
		VALIDATIONS: {
			REQUIRED: 'Пожалуйста, укажите время заезда.',
		},
	},
	DEPARTURE: {
		LABEL: 'Время выезда',
		VALIDATIONS: {
			REQUIRED: 'Пожалуйста, укажите время выезда.',
		},
	},
	POSTER: {
		LABEL: 'Постер',
		VALIDATIONS: {
			REQUIRED: 'Пожалуйста, выберите постер.',
		},
	},
	BANNER: {
		LABEL: 'Баннер',
		VALIDATIONS: {
			REQUIRED: 'Пожалуйста, выберите баннер.',
		},
	},
	FILE: {
		LABEL: 'Изображение',
		VALIDATIONS: {
			REQUIRED: 'Пожалуйста, выберите изображение.',
		},
	},
	ACCEPT_CHILDREN: {
		LABEL: 'Принимаем с детьми',
		VALIDATIONS: {
			REQUIRED: 'Укажите, с какого возраста принимаются дети.',
		},
	},
	ACCEPT_ANIMALS: {
		LABEL: 'Проживание с животными',
		VALIDATIONS: {
			REQUIRED: 'Укажите, разрешено ли проживание с животными.',
		},
	},
	ACCEPT_SMOKING: {
		LABEL: 'Курение на территории',
		VALIDATIONS: {
			REQUIRED: 'Укажите, разрешено ли курение на территории.',
		},
	},
	PREPAYMENT: {
		PLACEHOLDER: 'Предоплата (если есть)',
	},
	CANCELLATION_POLICY: {
		PLACEHOLDER: 'Условия отмены брони (если есть)',
		VALIDATIONS: {
			MIN_LENGTH: 'Условия отмены должны содержать не менее 50 символов.',
			MAX_LENGTH: 'Условия отмены не должны превышать 300 символов.',
		},
	},
	CATEGORY: {
		LABEL: 'Категория',
		VALIDATIONS: {
			REQUIRED: 'Пожалуйста, выберите категорию.',
		},
	},
	DIRECTION: {
		LABEL: 'Направление',
		VALIDATIONS: {
			REQUIRED: 'Пожалуйста, выберите направление.',
		},
	},
	ACCORDION: {
		HEADING: {
			PLACEHOLDER: 'Вопрос',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, введите вопрос.',
			},
		},
		DESCRIPTION: {
			PLACEHOLDER: 'Ответ',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, введите ответ.',
				MIN_LENGTH: 'Ответ должен содержать не менее 50 символов.',
				MAX_LENGTH: 'Ответ не должен превышать 300 символов.',
			},
		},
	},
}

export const ACCOUNT_EDIT_PROPERTY_TIMES: ISelectOption[] = Array.from(
	{ length: 24 },
	(_, hour) => {
		const times: ISelectOption[] = []

		const ampm = hour < 12 ? 'AM' : 'PM'
		const hour12 = hour % 12 === 0 ? 12 : hour % 12

		const dateFullHour = new Date()
		dateFullHour.setHours(hour, 0, 0, 0)

		const dateHalfHour = new Date()
		dateHalfHour.setHours(hour, 30, 0, 0)

		times.push({
			label: `${hour12}:00 ${ampm}`,
			value: dateFullHour.toString(),
		})

		times.push({
			label: `${hour12}:30 ${ampm}`,
			value: dateHalfHour.toString(),
		})

		return times
	}
).flat()

export const ACCOUNT_EDIT_PROPERTY_ACCEPT_CHILDREN: ISelectOption[] = [
	{
		label: 'Любого возраста',
		value: 'Любого возраста',
	},
	...Array.from({ length: 17 }, (_, i) => {
		const age = i + 1

		return {
			label: `С ${age} ${age === 1 ? 'года' : 'лет'}`,
			value: `С ${age} ${age === 1 ? 'года' : 'лет'}`,
		}
	}),
]

export const ACCOUNT_EDIT_PROPERTY_ACCEPT_ANIMALS: ISelectOption[] = [
	{
		label: 'Разрешено',
		value: 'Разрешено',
	},
	{
		label: 'Запрещено',
		value: 'Запрещено',
	},
	{
		label: 'По согласованию',
		value: 'По согласованию',
	},
]

export const ACCOUNT_EDIT_PROPERTY_ACCEPT_SMOKING: ISelectOption[] = [
	{
		label: 'Разрешено',
		value: 'Разрешено',
	},
	{
		label: 'Запрещено',
		value: 'Запрещено',
	},
	{
		label: 'По согласованию',
		value: 'По согласованию',
	},
]
