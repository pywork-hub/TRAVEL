import type { ISelectOption } from '@/shared/interfaces/components/elements/form/select/select.interface'

export const DATE_BASE = {
	MONTHS: {
		UPPERCASE: [
			'Январь',
			'Февраль',
			'Март',
			'Апрель',
			'Май',
			'Июнь',
			'Июль',
			'Август',
			'Сентябрь',
			'Октябрь',
			'Ноябрь',
			'Декабрь',
		],
		LOWERCASE: [
			'января',
			'февраля',
			'марта',
			'апреля',
			'мая',
			'июня',
			'июля',
			'августа',
			'сентября',
			'октября',
			'ноября',
			'декабря',
		],
	},
	DAYS: {
		SHORT: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
	},
}

export const GUESTS_COUNT: ISelectOption[] = [
	...Array.from({ length: 8 }, (_, i) => {
		const count = i + 1

		return {
			label: String(count),
			value: String(count),
		}
	}),
]
