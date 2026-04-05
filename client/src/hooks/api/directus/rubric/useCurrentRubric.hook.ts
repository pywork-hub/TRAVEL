import {
	CurrentRubricDocument,
	type CurrentRubricQuery,
	type CurrentRubricQueryVariables,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentRubric = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentRubricQuery,
		CurrentRubricQueryVariables
	>({
		query: CurrentRubricDocument,
		variables: {
			slug,
		},
	})

	return {
		rubric: data.rubric[0],
		rubrics: data.rubrics,
	}
}
