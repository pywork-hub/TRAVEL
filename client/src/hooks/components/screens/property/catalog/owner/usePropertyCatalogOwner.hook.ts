import { COMMON_ROUTE } from '@/base/route/route.base'
import PhoneIcon from '@/components/icons/other/PhoneIcon'
import MaxIcon from '@/components/icons/social/MaxIcon'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'
import { formatPhone } from '@/utils/formats/phone/format-phone.util'
import type { FC } from 'react'
import { TelegramIcon, WhatsappIcon } from 'react-share'

export const usePropertyCatalogOwner = ({
	property,
	styles,
}: ICurrentProperty) => {
	const owner = property.owner

	const contacts = [
		{
			type: 'phone',
			value: owner.phone,
			icon: PhoneIcon,
			href: COMMON_ROUTE.PHONE(formatPhone(owner.phone)),
			className: styles?.phone,
		},
		owner.telegram && {
			type: 'telegram',
			value: owner.telegram,
			icon: TelegramIcon,
			href: COMMON_ROUTE.TELEGRAM(formatPhone(owner.telegram)),
			className: styles?.telegram,
		},
		owner.max && {
			type: 'max',
			value: owner.max,
			icon: MaxIcon,
			className: styles?.max,
		},
		owner.whatsapp && {
			type: 'whatsapp',
			value: owner.whatsapp,
			icon: WhatsappIcon,
			href: COMMON_ROUTE.WHATSAPP(formatPhone(owner.whatsapp)),
			className: styles?.whatsapp,
		},
	].filter(Boolean) as {
		type: string
		value: string
		icon: FC
		href?: string
		className: string
	}[]

	const groupedByValue = contacts.reduce<Record<string, typeof contacts>>(
		(acc, contact) => {
			if (!acc[contact.value]) acc[contact.value] = []
			acc[contact.value].push(contact)
			return acc
		},
		{}
	)

	return {
		groupedByValue,
	}
}
