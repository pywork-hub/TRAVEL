import {
	type HomePageQuery,
	type HomePageQueryVariables,
	HomePageDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'

export const useHomePage = async () => {
	const now = new Date()
	const month = now.getMonth() + 1
	const year = now.getFullYear()

	const moscow = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' }))

	const { data } = await apolloClient.query<
		HomePageQuery,
		HomePageQueryVariables
	>({
		query: HomePageDocument,
		variables: {
			year,
			month,
			now: moscow as any,
		},
	})

	return {
		page: data.home_page,
	}
}
