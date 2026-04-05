import { EXTERNAL_ROUTE } from '@/base/route/route.base'
import TelegramIcon from '@/components/icons/social/TelegramIcon'
import VKIcon from '@/components/icons/social/VKIcon'
import type { TypeSocialItem } from '@/shared/types/components/elements/social/social.type'

export const SOCIAL_BASE: TypeSocialItem[] = [
	{
		icon: TelegramIcon,
		href: EXTERNAL_ROUTE.SOCIAL.TELEGRAM,
	},
	{
		icon: VKIcon,
		href: EXTERNAL_ROUTE.SOCIAL.VK,
	},
]
