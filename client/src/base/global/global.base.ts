export const IS_SERVER = typeof window === 'undefined'
export const IS_PRODUCTION = process.env.ENV === 'production'

export const NO_INDEX_PAGE = { robots: { index: false, follow: false } }
export const WEBSITE_URL = process.env.CLIENT_URL as string
export const DIRECTUS_URL = process.env.DIRECTUS_URL as string

export const BRAND_NAME = 'Abh.travel'
export const EMAIL = 'support@abh-travel.com'
