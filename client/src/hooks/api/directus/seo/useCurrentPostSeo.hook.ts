import {
	type CurrentPostSeoQuery,
	type CurrentPostSeoQueryVariables,
	CurrentPostSeoDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentPostSeo = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentPostSeoQuery,
		CurrentPostSeoQueryVariables
	>({
		query: CurrentPostSeoDocument,
		variables: {
			slug,
		},
	})

	return {
		seo: data.posts?.[0]?.seo,
	}
}
