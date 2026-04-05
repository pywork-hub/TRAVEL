import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	reactStrictMode: true,
	poweredByHeader: false,
	env: {
		ENV: process.env.APP_ENV,
		SERVER_URL: process.env.NEST_APP_URL,
		CLIENT_URL: process.env.NEXT_APP_URL,
		DIRECTUS_URL: process.env.DIRECTUS_APP_URL,
		SERVER_GRAPHQL_URL: process.env.SERVER_GRAPHQL_URL,
		DIRECTUS_GRAPHQL_URL: process.env.DIRECTUS_GRAPHQL_URL,
		YANDEX_TOKEN: process.env.YANDEX_TOKEN,
	},
	async rewrites() {
		return [
			{
				source: `/storage/:path*`,
				destination: `${process.env.DIRECTUS_APP_URL}/assets/:path*`,
			},
		]
	},
}

export default nextConfig
