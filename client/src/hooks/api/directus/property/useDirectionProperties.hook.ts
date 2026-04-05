import {
	type DirectionQuery,
	type DirectionQueryVariables,
	DirectionDocument,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'

export const useDirectionProperties = async ({
	property,
}: ICurrentProperty) => {
	const now = new Date()
	const month = now.getMonth() + 1
	const year = now.getFullYear()

	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const { data } = await apolloClient.query<
		DirectionQuery,
		DirectionQueryVariables
	>({
		query: DirectionDocument,
		variables: {
			directionId: property.direction.id,
			propertyId: property.id,
			year,
			month,
			now: moscow as any,
		},
	})

	return {
		direction: data?.directions_by_id,
	}
}
