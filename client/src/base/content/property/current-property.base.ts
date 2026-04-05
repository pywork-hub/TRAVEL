import { INTERNAL_ROUTE } from '@/base/route/route.base'
import CoinsIcon from '@/components/icons/other/CoinsIcon'
import DoubleBedIcon from '@/components/icons/other/DoubleBedIcon'
import ImageIcon from '@/components/icons/other/ImageIcon'
import PaperIcon from '@/components/icons/other/PaperIcon'
import ScaleIcon from '@/components/icons/other/ScaleIcon'
import StarIcon from '@/components/icons/other/StarIcon'

export const CURRENT_PROPERTY_BASE = {
	menu: [
		{
			icon: ImageIcon,
			label: 'Фотографии',
			href: `#${INTERNAL_ROUTE.CURRENT_PROPERTY.GALLERY}`,
		},
		{
			icon: DoubleBedIcon,
			label: 'Номера',
			href: `#${INTERNAL_ROUTE.CURRENT_PROPERTY.ROOMS}`,
		},
		{
			icon: CoinsIcon,
			label: 'Цены',
			href: `#${INTERNAL_ROUTE.CURRENT_PROPERTY.PRICES}`,
		},
		{
			icon: PaperIcon,
			label: 'Описание',
			href: `#${INTERNAL_ROUTE.CURRENT_PROPERTY.DESCRIPTION}`,
		},
		{
			icon: ScaleIcon,
			label: 'Правила',
			href: `#${INTERNAL_ROUTE.CURRENT_PROPERTY.RULES}`,
		},
		{
			icon: StarIcon,
			label: 'Отзывы',
			href: `#${INTERNAL_ROUTE.CURRENT_PROPERTY.REVIEWS}`,
		},
	],
}

export const CURRENT_PROPERTY_FORM_BASE = {
	COMPLAINT: {
		PLACEHOLDER: 'Опишите вашу проблему или оставьте комментарий',
		VALIDATIONS: {
			REQUIRED: 'Пожалуйста, опишите суть жалобы.',
			MIN_LENGTH: 'Комментарий должен содержать не менее 100 символов.',
			MAX_LENGTH: 'Комментарий не должен превышать 500 символов.',
		},
	},
	REVIEW: {
		RATING: {
			LABEL: 'Выберите вашу оценку (от 1 до 5)',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, поставьте оценку объекту.',
				MIN_LENGTH: 'Минимальная оценка - 1 звезда.',
				MAX_LENGTH: 'Максимальная оценка - 5 звёзд.',
			},
		},
		COMMENT: {
			PLACEHOLDER: 'Напишите ваш отзыв о проживании или впечатлениях',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, оставьте отзыв.',
				MIN_LENGTH: 'Отзыв должен содержать не менее 100 символов.',
				MAX_LENGTH: 'Отзыв не должен превышать 300 символов.',
			},
		},
	},
	REQUEST: {
		GUESTS_COUNT: {
			PLACEHOLDER: 'Количество гостей',
			VALIDATIONS: {
				REQUIRED: 'Пожалуйста, укажите количество гостей.',
			},
		},
		COMMENT: {
			PLACEHOLDER: 'Опишите ваши пожелания или особые условия заселения',
			VALIDATIONS: {
				MAX_LENGTH: 'Комментарий не должен превышать 300 символов.',
			},
		},
	},
}
