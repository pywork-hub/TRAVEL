import {
	type BlogPageQuery,
	type BlogPageQueryVariables,
	BlogPageDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'

export const useBlogPage = async () => {
	const { data } = await apolloClient.query<
		BlogPageQuery,
		BlogPageQueryVariables
	>({
		query: BlogPageDocument,
	})
	
	return {
		page: data,
	}
}
