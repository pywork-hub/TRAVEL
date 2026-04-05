import telegramImage from '@/assets/images/telegram.webp'
import vkontakteImage from '@/assets/images/vkontakte.webp'
import { BRAND_NAME } from '@/base/global/global.base'
import { EXTERNAL_ROUTE } from '@/base/route/route.base'
import type { TypeNetwork } from '@/shared/types/components/parts/network/network.type'

export const HOME_NETWORKS_BASE: TypeNetwork[] = [
	{
		side: 'left',
		heading:
			'Горящие предложения, конкурсы с бесплатным проживанием в группе ВК!',
		image: {
			src: vkontakteImage.src,
			width: 310,
			height: 338,
			alt: `${BRAND_NAME} ВКонтакте`,
			decoding: 'async',
			loading: 'lazy',
		},
		button: {
			label: 'Присоединяйтесь',
			href: EXTERNAL_ROUTE.SOCIAL.VK,
		},
	},
	{
		side: 'right',
		heading: 'Подписывайтесь на нас в телеграме!',
		description: 'Будьте в курсе горячих предложений и акций!',
		image: {
			src: telegramImage.src,
			width: 450,
			height: 295,
			alt: `${BRAND_NAME} Телеграм`,
			decoding: 'async',
			loading: 'lazy',
		},
		button: {
			label: 'Подписаться',
			href: EXTERNAL_ROUTE.SOCIAL.TELEGRAM,
		},
	},
]
