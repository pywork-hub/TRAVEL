import {
	type HomePageSeoQuery,
	type HomePageSeoQueryVariables,
	HomePageSeoDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'

export const useHomePageSeo = async () => {
	const { data } = await apolloClient.query<
		HomePageSeoQuery,
		HomePageSeoQueryVariables
	>({
		query: HomePageSeoDocument,
	})

	return {
		seo: data.home_page.seo,
	}
}
