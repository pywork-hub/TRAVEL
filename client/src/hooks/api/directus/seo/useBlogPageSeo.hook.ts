import {
	type BlogPageSeoQuery,
	type BlogPageSeoQueryVariables,
	BlogPageSeoDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'

export const useBlogPageSeo = async () => {
	const { data } = await apolloClient.query<
		BlogPageSeoQuery,
		BlogPageSeoQueryVariables
	>({
		query: BlogPageSeoDocument,
	})

	return {
		seo: data.blog_page.seo,
	}
}
