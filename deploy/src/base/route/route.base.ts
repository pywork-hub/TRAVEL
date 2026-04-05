export const PUBLIC_ROUTE = {
	HOME: '/',
	POLICIES: {
		AGREEMENT: '/policy/agreement',
		PRIVACY: '/policy/privacy',
	},
}

export const EXTERNAL_ROUTE = {
	MAP: (lat: string, lng: string) =>
		`https://yandex.ru/map-widget/v1/?ll=${lng},${lat}&z=19&pt=${lng},${lat}&lang=ru_RU`,
}

export const INTERNAL_ROUTE = {
	FORM: 'form',
	GALLERY: 'gallery',
	ROOMS: 'rooms',
	RULES: 'rules',
	ADDRESS: 'address',
}

export const COMMON_ROUTE = {
	PHONE: (phone: string) => `tel: ${phone}`,
}
