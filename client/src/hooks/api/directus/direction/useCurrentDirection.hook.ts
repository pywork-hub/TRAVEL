import {
	type CurrentDirectionQuery,
	type CurrentDirectionQueryVariables,
	CurrentDirectionDocument,
	PricesDocument,
	PricesQuery,
	PricesQueryVariables,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ICurrentDirectionHook } from '@/shared/interfaces/hooks/api/directus/direction/direction.interface'

export const useCurrentDirection = async ({
	slug,
	searchParams,
}: ICurrentDirectionHook) => {
	const now = new Date()
	const month = now.getMonth() + 1
	const year = now.getFullYear()

	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const query = {
		rating: searchParams?.rating ? +searchParams.rating : null,
		features: searchParams?.features ? searchParams.features.split(',') : [],
		page: searchParams?.page ? +searchParams.page : 0,
		price: {
			min: searchParams?.price_min ? +searchParams.price_min : null,
			max: searchParams?.price_max ? +searchParams.price_max : null,
		},
	}

	let pricesIds: string[] = []

	if (query.price.min || query.price.max) {
		const { data } = await apolloClient.query<
			PricesQuery,
			PricesQueryVariables
		>({
			query: PricesDocument,
			variables: {
				year,
				month,
			},
		})

		pricesIds = data.prices.map(({ id }) => id)
	}

	const filter: any = {
		_and: [
			{ direction: { slug: { _eq: slug } } },
			{ paid_until: { _gte: moscow } },
			...(query.features.length > 0
				? [
						{
							features: {
								property_features_item_id: {
									slug: { _in: query.features },
								},
							},
						},
				  ]
				: []),
			...(query.rating !== null
				? query.rating === 5
					? [{ average_rating: { _eq: 5 } }]
					: query.rating === 0
					? [{ average_rating: { _null: true } }]
					: [
							{ average_rating: { _gte: query.rating } },
							{ average_rating: { _lt: query.rating + 1 } },
					  ]
				: []),

			...(query.price.min !== null || query.price.max !== null
				? [
						{
							prices: {
								_and: [
									...(query.price.min != null
										? [{ price: { _gte: query.price.min } }]
										: []),
									...(query.price.max != null
										? [{ price: { _lte: query.price.max } }]
										: []),
									{ id: { _in: pricesIds } },
								],
							},
						},
				  ]
				: []),
		],
	}

	const { data } = await apolloClient.query<
		CurrentDirectionQuery,
		CurrentDirectionQueryVariables
	>({
		query: CurrentDirectionDocument,
		variables: {
			slug,
			year,
			month,
			offset: query.page * 20,
			filter,
		},
	})

	return {
		direction: data.directions?.[0],
		categories: data.categories || [],
		features: data.property_features || [],
		reviews: data.reviews || [],
		pricesIds,
		reviewsCount: data.allReviews.length || 0,
		count: data.allProperties.length || 0,
	}
}
