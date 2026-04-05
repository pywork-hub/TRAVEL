import { PUBLIC_ROUTE } from '@/base/route/route.base'

export const FOOTER_BASE = {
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
