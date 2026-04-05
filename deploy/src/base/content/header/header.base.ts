import { INTERNAL_ROUTE } from '@/base/route/route.base'

export const HEADER_BASE = {
	menu: [
		{
			label: 'Фотогалерея',
			href: `#${INTERNAL_ROUTE.GALLERY}`,
		},
		{
			label: 'Номера',
			href: `#${INTERNAL_ROUTE.ROOMS}`,
		},
		{
			label: 'Условия',
			href: `#${INTERNAL_ROUTE.RULES}`,
		},
		{
			label: 'Адрес',
			href: `#${INTERNAL_ROUTE.ADDRESS}`,
		},
	],
}
