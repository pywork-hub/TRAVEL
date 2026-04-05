import {
	type HomePageQuery,
	type HomePageQueryVariables,
	HomePageDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import { headers } from 'next/headers'

export const useHomePage = async () => {
	const headersList = await headers()
	const host = headersList.get('host') || ''

	const subdomain = host.split('.')[0]
	// const subdomain = 'subdomain'

	const now = new Date()

	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const currentYear = moscow.getFullYear()

	const { data } = await apolloClient.query<
		HomePageQuery,
		HomePageQueryVariables
	>({
		query: HomePageDocument,
		variables: {
			subdomain,
			currentMonth: moscow.getMonth(),
			currentYear,
			nextYear: currentYear + 1,
			now: moscow as any,
		},
	})
	
	return {
		subdomain,
		page: data.websites?.[0]?.property,
	}
}
