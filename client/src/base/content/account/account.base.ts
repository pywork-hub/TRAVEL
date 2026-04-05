import { SECURE_ROUTE } from '@/base/route/route.base'
import CoinsIcon from '@/components/icons/other/CoinsIcon'
import MessageCircleIcon from '@/components/icons/other/MessageCircleIcon'
import PaperIcon from '@/components/icons/other/PaperIcon'
import PropertyIcon from '@/components/icons/other/PropertyIcon'
import QuestionCircleIcon from '@/components/icons/other/QuestionCircleIcon'
import WalletIcon from '@/components/icons/other/WalletIcon'

export const ACCOUNT_MENU_BASE = [
	{
		icon: PropertyIcon,
		label: 'Мои объекты',
		href: SECURE_ROUTE.ACCOUNT.DASHBOARD,
	},
	{
		icon: CoinsIcon,
		label: 'Даты и цены',
		href: SECURE_ROUTE.ACCOUNT.PRICES,
	},
	{
		icon: PaperIcon,
		label: 'Заявки',
		href: SECURE_ROUTE.ACCOUNT.REQUESTS,
	},
	{
		icon: MessageCircleIcon,
		label: 'Отзывы',
		href: SECURE_ROUTE.ACCOUNT.REVIEWS,
	},
	{
		icon: WalletIcon,
		label: 'Оплата услуг',
		href: SECURE_ROUTE.ACCOUNT.PAYMENT,
	},
	{
		icon: QuestionCircleIcon,
		label: 'Помощь',
		href: SECURE_ROUTE.ACCOUNT.SUPPORT,
	},
]
