import {
	CurrentDirectionSeoDocument,
	type CurrentDirectionSeoQuery,
	type CurrentDirectionSeoQueryVariables,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentDirectionSeo = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentDirectionSeoQuery,
		CurrentDirectionSeoQueryVariables
	>({
		query: CurrentDirectionSeoDocument,
		variables: {
			slug,
		},
	})

	return {
		seo: data.directions?.[0]?.seo,
	}
}
