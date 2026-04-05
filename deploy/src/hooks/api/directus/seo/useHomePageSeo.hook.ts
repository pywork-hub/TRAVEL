import {
	type HomePageSeoQuery,
	type HomePageSeoQueryVariables,
	HomePageSeoDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import { headers } from 'next/headers'

export const useHomePageSeo = async () => {
	const headersList = await headers()
	const host = headersList.get('host') || ''

	const subdomain = host.split('.')[0]

	const now = new Date()

	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const { data } = await apolloClient.query<
		HomePageSeoQuery,
		HomePageSeoQueryVariables
	>({
		query: HomePageSeoDocument,
		variables: {
			subdomain,
			now: moscow as any,
		},
	})

	return {
		seo: data.websites?.[0]?.property?.seo,
	}
}
