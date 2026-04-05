import {
	useAccountPricesLazyQuery,
	type AccountPricesQuery,
	type Properties_Filter,
} from '@/__generated__/directus/output'
import {
	useUpdatePricesMutation,
	type UpdatePriceInput,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { PRICE_SUCCESS } from '@/notifications/success/price/price.success'
import { useUserStore } from '@/store/user/user.store'
import { useEffect, useState } from 'react'
import { type SubmitHandler } from 'react-hook-form'

export const useAccountPrices = () => {
	const now = new Date()
	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const initialYear = moscow.getFullYear()
	const month = moscow.getMonth() + 1

	const [year, setYear] = useState(initialYear)
	const [isFirstLoading, setIsFirstLoading] = useState(true)
	const [isChanged, setIsChanged] = useState(false)

	const [prices, setPrices] = useState<UpdatePriceInput[]>([])

	const [{ dashboard, properties }, setState] = useState<{
		dashboard: AccountPricesQuery['dashboard'][0] | null
		properties: AccountPricesQuery['properties']
	}>({
		dashboard: null,
		properties: [],
	})

	const { user } = useUserStore()

	const [getPrices, { loading: isPricesLoading }] =
		useAccountPricesLazyQuery(APOLLO_OPTIONS)

	const onProperty = (id: string) => {
		const filter = {
			owner: { email: { _eq: user?.email } },
			id: { _eq: id },
		} as Properties_Filter

		getPrices({
			variables: {
				filter,
				userEmail: user!.email,
				year: initialYear,
				currentMonth: month,
			},
			onCompleted: ({ dashboard, properties }) => {
				const fetchedPrices = dashboard[0].rooms.flatMap((room) =>
					room.prices.map((p) => ({
						room: Number(room.id),
						price: p.price,
						month: p.month,
						year: p.year,
					}))
				)

				setYear(initialYear)
				setState({ dashboard: dashboard[0], properties })
				setPrices(fetchedPrices)
			},
		})
	}

	const onTab = (year: number) => {
		const filter = {
			owner: { email: { _eq: user?.email } },
			id: { _eq: dashboard?.id },
		} as Properties_Filter

		getPrices({
			variables: {
				filter,
				userEmail: user!.email,
				year,
				currentMonth: year !== initialYear ? 1 : month,
			},
			onCompleted: ({ dashboard, properties }) => {
				const fetchedPrices = dashboard[0].rooms.flatMap((room) =>
					room.prices.map((p) => ({
						room: Number(room.id),
						price: p.price,
						month: p.month,
						year: p.year,
					}))
				)

				setYear(year)
				setState({ dashboard: dashboard[0], properties })
				setPrices(fetchedPrices)
			},
		})
	}

	const [updatePricesMutation, { loading }] =
		useUpdatePricesMutation(APOLLO_OPTIONS)

	const onSubmit: SubmitHandler<UpdatePriceInput[]> = async (input) => {
		const normalized = Object.values(input).map((item) => ({
			room: +item.room,
			year: +item.year,
			month: +item.month,
			price: +item.price,
		}))

		await updatePricesMutation({
			variables: {
				input: normalized,
			},
			onCompleted: ({ updatePrices }) => {
				setIsChanged(false)
				setPrices(updatePrices)
				return PRICE_SUCCESS.UPDATE()
			},
		})
	}

	useEffect(() => {
		if (!user) return

		const filter = {
			owner: { email: { _eq: user.email } },
		} as Properties_Filter

		getPrices({
			variables: {
				filter,
				userEmail: user.email,
				year: initialYear,
				currentMonth: month,
			},
			onCompleted: ({ dashboard, properties }) => {
				const fetchedPrices = dashboard[0].rooms.flatMap((room) =>
					room.prices.map((p) => ({
						room: Number(room.id),
						price: p.price,
						month: p.month,
						year: p.year,
					}))
				)

				setState({ dashboard: dashboard[0], properties })
				setPrices(fetchedPrices)
				setIsFirstLoading(false)
			},
		})
	}, [user])

	const groups = Object.values(
		prices.reduce((acc: any, p) => {
			if (!acc[p.room]) {
				acc[p.room] = {
					room: p.room,
					prices: [],
				}
			}
			acc[p.room].prices.push(p)

			return acc
		}, {})
	) as {
		room: number
		prices: UpdatePriceInput[]
	}[]

	return {
		groups,
		isPricesLoading,
		onSubmit,
		isLoading: loading,
		isChanged,
		setIsChanged,
		year,
		initialYear,
		dashboard,
		properties,
		user,
		isFirstLoading,
		onProperty,
		onTab,
	}
}
