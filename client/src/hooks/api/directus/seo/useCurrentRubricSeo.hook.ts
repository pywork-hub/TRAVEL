import {
	type CurrentRubricSeoQuery,
	type CurrentRubricSeoQueryVariables,
	CurrentRubricSeoDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentRubricSeo = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentRubricSeoQuery,
		CurrentRubricSeoQueryVariables
	>({
		query: CurrentRubricSeoDocument,
		variables: {
			slug,
		},
	})

	return {
		seo: data.rubrics?.[0]?.seo,
	}
}
