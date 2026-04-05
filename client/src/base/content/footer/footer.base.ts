import { PUBLIC_ROUTE } from '@/base/route/route.base'

export const FOOTER_BASE = {
	menu: [
		{
			label: 'О компании',
			href: PUBLIC_ROUTE.ABOUT,
		},
		{
			label: 'Контакты',
			href: PUBLIC_ROUTE.CONTACTS,
		},
		{
			label: 'Помощь',
			href: PUBLIC_ROUTE.SUPPORT,
		},
		{
			label: 'Блог',
			href: PUBLIC_ROUTE.BLOG.EXPLORE,
		},
		{
			label: 'Отзывы',
			href: PUBLIC_ROUTE.REVIEWS,
		},
	],
	policies: [
		{
			label: 'Пользовательское соглашение',
			href: PUBLIC_ROUTE.POLICIES.AGREEMENT,
		},
		{
			label: 'Обработка персональных данных',
			href: PUBLIC_ROUTE.POLICIES.PRIVACY,
		},
	],
}
