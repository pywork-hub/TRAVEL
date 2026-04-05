import {
	type CurrentPropertyQuery,
	type CurrentPropertyQueryVariables,
	CurrentPropertyDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentProperty = async ({ slug }: ISlug) => {
	const now = new Date()

	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const currentYear = moscow.getFullYear()

	const { data } = await apolloClient.query<
		CurrentPropertyQuery,
		CurrentPropertyQueryVariables
	>({
		query: CurrentPropertyDocument,
		variables: {
			slug,
			currentMonth: moscow.getMonth(),
			currentYear,
			nextYear: currentYear + 1,
			now: moscow as any,
		},
	})

	return {
		property: data.properties?.[0],
		categories: data.categories,
		reviewsCount: data.reviews_aggregated[0].count.rating || 0,
	}
}
