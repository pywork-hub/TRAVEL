import { usePropertiesLazyQuery } from '@/__generated__/directus/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useDebounce } from '@/hooks/helpers/debounce/useDebounce.hook'
import type { ICurrentDirectionCatalog } from '@/shared/interfaces/api/directus/direction/direction.interface'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export const useProperties = ({
	direction,
	pricesIds,
	count,
}: ICurrentDirectionCatalog) => {
	const [isMounted, setIsMounted] = useState(false)

	const searchParams = useSearchParams()

	const initialRating = searchParams.get('rating')
	const initialFeatures = searchParams.get('features')?.split(',') || []
	const initialPage = searchParams.get('page')
	const initialPriceMin = searchParams.get('price_min')
	const initialPriceMax = searchParams.get('price_max')

	const [query, setQuery] = useState({
		page: initialPage ? +initialPage : 1,
		rating: initialRating ? +initialRating : null,
		features: initialFeatures,
		price: {
			min: initialPriceMin ? +initialPriceMin : (null as number | null),
			max: initialPriceMax ? +initialPriceMax : (null as number | null),
		},
	})

	const [catalog, setCatalog] = useState({
		properties: direction.properties || [],
		count,
		pricesIds: pricesIds || [],
	})

	const now = new Date()
	const month = now.getMonth() + 1
	const year = now.getFullYear()

	const debouncedQuery = useDebounce(query, 300)

	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const filter: any = {
		_and: [
			{ direction: { id: { _eq: +direction.id } } },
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

	const [fetch, { loading }] = usePropertiesLazyQuery(APOLLO_OPTIONS)

	const getMore = () =>
		fetch({
			variables: {
				offset: query.page * 20,
				year,
				month,
				filter,
			},
			onCompleted: ({ properties, allProperties, prices }) =>
				setCatalog((prev) => ({
					properties: [...prev.properties, ...properties],
					count: allProperties.length,
					pricesIds: prices.map(({ id }) => id),
				})),
		})

	useEffect(() => {
		setIsMounted(true)
	}, [])

	useEffect(() => {
		const params = new URLSearchParams()

		if (query.rating !== null) params.set('rating', String(query.rating))
		if (query.features.length > 0)
			params.set('features', query.features.join(','))
		if (query.page > 1) params.set('page', String(query.page))

		if (query.price.min !== null)
			params.set('price_min', String(query.price.min))
		if (query.price.max !== null)
			params.set('price_max', String(query.price.max))

		window.history.replaceState(
			{},
			'',
			`${window.location.pathname}?${params.toString()}`
		)

		if (isMounted) {
			fetch({
				variables: {
					offset: query.page * 20,
					year,
					month,
					filter,
				},
				onCompleted: ({ properties, allProperties, prices }) => {
					setCatalog({
						properties,
						count: allProperties.length || 0,
						pricesIds: prices.map(({ id }) => id),
					})
				},
			})
		}
	}, [debouncedQuery])

	return {
		query,
		setQuery,
		catalog,
		getMore,
		isLoading: loading,
	}
}
