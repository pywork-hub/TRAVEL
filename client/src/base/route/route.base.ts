export const PUBLIC_ROUTE = {
	HOME: '/',
	ABOUT: '/about',
	CONTACTS: '/contacts',
	SUPPORT: '/support',
	BLOG: {
		EXPLORE: '/blog',
		RUBRIC: (slug: string) => `/blog/rubric/${slug}`,
		POST: (slug: string) => `/blog/post/${slug}`,
	},
	REVIEWS: '/reviews',
	CATALOG: `/catalog`,
	DIRECTION: (slug: string) => `/direction/${slug}`,
	CATEGORY: (slug: string) => `/category/${slug}`,
	PROPERTY: (slug: string) => `/property/${slug}`,
	POLICIES: {
		AGREEMENT: '/policy/agreement',
		PRIVACY: '/policy/privacy',
	},
}

export const SECURE_ROUTE = {
	FAVORITES: '/favorites',
	ACCOUNT: {
		DASHBOARD: '/account/dashboard',
		PRICES: '/account/prices',
		REQUESTS: '/account/requests',
		REVIEWS: '/account/reviews',
		PAYMENT: '/account/payment',
		SUPPORT: '/account/support',
	},
}

export const EXTERNAL_ROUTE = {
	MAP: {
		YANDEX: (lat: string, lng: string) =>
			`https://yandex.ru/map-widget/v1/?ll=${lng},${lat}&z=19&pt=${lng},${lat}&lang=ru_RU`,
	},
	SOCIAL: {
		TELEGRAM: 'https://t.me/username',
		VK: 'https://vk.com/community',
	},
}

export const INTERNAL_ROUTE = {
	CURRENT_PROPERTY: {
		GALLERY: 'gallery',
		ROOMS: 'rooms',
		PRICES: 'prices',
		DESCRIPTION: 'description',
		RULES: 'rules',
		REVIEWS: 'reviews',
	},
}

export const COMMON_ROUTE = {
	PHONE: (phone: string) => `tel: ${phone}`,
	TELEGRAM: (phone: string) => `https://t.me/+${phone}`,
	WHATSAPP: (phone: string) => `https://wa.me/${phone}`,
}
