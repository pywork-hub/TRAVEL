import {
	type AccountPaymentQuery,
	useAccountPaymentLazyQuery,
} from '@/__generated__/directus/output'
import {
	type ApplyPromocodeInput,
	useApplyPromocodeMutation,
	useCreatePaymentMutation,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import { useUserStore } from '@/store/user/user.store'
import { useEffect, useState } from 'react'
import { type SubmitHandler, useForm } from 'react-hook-form'

export const useAccountPayment = () => {
	const [isFirstLoading, setIsFirstLoading] = useState(true)
	const [page, setPage] = useState(1)
	const [promocode, setPromocode] = useState<any>(null)

	const [catalog, setCatalog] = useState<{
		properties: AccountPaymentQuery['properties']
		count: number
	}>({
		properties: [],
		count: 0,
	})

	const now = new Date(
		new Date().toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const { user } = useUserStore()

	const [getPaymentQuery, { loading }] = useAccountPaymentLazyQuery({
		...APOLLO_OPTIONS,
	})

	useEffect(() => {
		if (!user) {
			return
		}

		getPaymentQuery({
			variables: {
				userEmail: user.email,
				offset: 0,
			},
			onCompleted: ({ properties, allProperties }) => {
				setCatalog({
					properties,
					count: allProperties.length,
				})
				setIsFirstLoading(false)
			},
		})
	}, [user])

	const getMore = () =>
		getPaymentQuery({
			variables: {
				userEmail: user!.email,
				offset: page * 20,
			},
			onCompleted: ({ properties, allProperties }) => {
				setCatalog({
					properties,
					count: allProperties.length,
				})
				setPage((p) => p + 1)
			},
		})

	const outside = useOutside<HTMLDivElement>()

	const {
		register,
		formState: { errors },
		handleSubmit,
	} = useForm<ApplyPromocodeInput>({
		mode: 'onSubmit',
	})

	const [applyPromocodeMutation, { loading: isPromocodeLoading }] =
		useApplyPromocodeMutation(APOLLO_OPTIONS)

	const [payMutation, { loading: isPayLoading }] = useCreatePaymentMutation({
		...APOLLO_OPTIONS,
		onCompleted: ({ createPayment }) => window.location.replace(createPayment),
	})

	const onSubmit: SubmitHandler<ApplyPromocodeInput> = async (input) =>
		await applyPromocodeMutation({
			variables: {
				input,
			},
			onCompleted: ({ applyPromocode }) =>
				setPromocode({
					...applyPromocode,
					code: input.code,
				}),
		})

	const onPay = (propertyId: number) =>
		payMutation({
			variables: {
				input: {
					propertyId: +propertyId,
					code: promocode?.code,
				},
			},
		})

	const oldPrice =
		catalog.properties.find((p) => p.id === outside.id)?.category
			.service_price || 0

	const discount = promocode
		? promocode.isFixed
			? promocode.value
			: (oldPrice * promocode.value) / 100
		: 0

	const newPrice = oldPrice - discount

	return {
		form: {
			register,
			errors,
			handleSubmit,
			onSubmit,
		},
		oldPrice,
		newPrice,
		promocode,
		setPromocode,
		isPromocodeLoading,
		isPayLoading,
		onPay,
		now,
		outside,
		user,
		isFirstLoading,
		getMore,
		isLoading: loading,
		catalog,
	}
}
