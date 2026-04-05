import {
	CurrentPropertySeoDocument,
	type CurrentPropertySeoQuery,
	type CurrentPropertySeoQueryVariables,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'

export const useCurrentPropertySeo = async ({ slug }: ISlug) => {
	const now = new Date()

	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const { data } = await apolloClient.query<
		CurrentPropertySeoQuery,
		CurrentPropertySeoQueryVariables
	>({
		query: CurrentPropertySeoDocument,
		variables: {
			slug,
			now: moscow as any,
		},
	})

	return {
		seo: data.properties?.[0]?.seo,
	}
}
