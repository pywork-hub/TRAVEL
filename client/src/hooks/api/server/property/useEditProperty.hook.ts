import {
	type EditPropertyInput,
	useDeletePropertyMutation,
	useEditPropertyMutation,
	usePropertyForEditLazyQuery,
} from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import { ACCOUNT_EDIT_PROPERTY_BASE } from '@/base/content/account/account-properties.base'
import { useDebounce } from '@/hooks/helpers/debounce/useDebounce.hook'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import { PROPERTY_SUCCESS } from '@/notifications/success/property/property.success'
import { formatTime } from '@/utils/formats/date/format-time.util'
import { initializeYmaps } from '@/utils/helpers/initialize-ymaps/initialize-ymaps.util'
import { useEffect, useMemo, useState } from 'react'
import {
	type SubmitHandler,
	useFieldArray,
	useForm,
	useWatch,
} from 'react-hook-form'

export const useEditProperty = (onRefetch: () => void) => {
	const state = useOutside<HTMLDivElement>()
	const [isSubmitted, setIsSubmitted] = useState(false)

	const form = useForm<EditPropertyInput>({
		mode: 'onSubmit',
		defaultValues: {
			rooms: [
				{
					name: '',
					guests_count: '0',
					rooms_count: '0',
					extra_beds_count: '0',
					area: '0',
					beds: [
						{
							count: '0',
							bed: null as any,
						},
					],
					features: [],
				},
			],
		},
	})

	const values = useWatch({
		control: form.control,
	})

	const accordionForm = useFieldArray({
		control: form.control,
		name: 'accordions',
	})

	const roomForm = useFieldArray({
		control: form.control,
		name: 'rooms',
	})

	const [errors, setErrors] = useState<{
		location?: string
		poster?: string
		banner?: string
		files?: string
		rooms?: { files?: string }[]
	}>({})

	const validateExtraErrors = (values: EditPropertyInput) => {
		const nextErrors: typeof errors = {}

		if (!values.location) {
			nextErrors.location =
				ACCOUNT_EDIT_PROPERTY_BASE.LOCATION.VALIDATIONS.REQUIRED
		}

		if (!values.old_poster && !values.new_poster) {
			nextErrors.poster = ACCOUNT_EDIT_PROPERTY_BASE.POSTER.VALIDATIONS.REQUIRED
		}

		if (!values.old_banner && !values.new_banner) {
			nextErrors.banner = ACCOUNT_EDIT_PROPERTY_BASE.BANNER.VALIDATIONS.REQUIRED
		}

		const files = [...(values.old_files || []), ...(values.new_files || [])]

		if (files.length === 0) {
			nextErrors.files = ACCOUNT_EDIT_PROPERTY_BASE.FILE.VALIDATIONS.REQUIRED
		}

		nextErrors.rooms = values.rooms?.map((room) => {
			const roomFiles = [...(room.old_files || []), ...(room.new_files || [])]

			return {
				files:
					roomFiles.length === 0
						? ACCOUNT_EDIT_PROPERTY_BASE.ROOM.FILE.VALIDATIONS.REQUIRED
						: undefined,
			}
		})

		return nextErrors
	}

	const [getQuery, { data, loading: isQueryLoading }] =
		usePropertyForEditLazyQuery({
			...APOLLO_OPTIONS,
			onCompleted: ({ propertyForEdit }) => {
				const property = propertyForEdit.property

				if (property) {
					const { features, ...rest } = property

					Object.entries(rest).forEach(([key, value]) => {
						form.setValue(key as any, value)
					})

					if (property.old_poster) {
						form.setValue('old_poster', property.old_poster)
					}

					if (property.old_banner) {
						form.setValue('old_banner', property.old_banner)
					}

					property.old_files.map((file, index) =>
						form.setValue(`old_files.${index}`, file)
					)

					if (property.arrival) {
						form.setValue('arrival', formatTime(property.arrival))
					}

					if (property.departure) {
						form.setValue('departure', formatTime(property.departure))
					}

					if (property.location) {
						setQuery(property.location.full_address)
					}

					if (property.features?.length) {
						form.setValue('features', property.features)
					}

					if (property.rooms) {
						property.rooms.map((room, index) => {
							form.setValue(`rooms.${index}`, room)
							form.setValue(`rooms.${index}.beds`, room.beds)
						})
					}

					if (property.accordions) {
						form.setValue('accordions', property.accordions)
					}
				}
			},
		})

	const [editPropertyMutation, { loading: isMutationLoading }] =
		useEditPropertyMutation({
			...APOLLO_OPTIONS,
			onCompleted: ({ editProperty }) => {
				if (editProperty) {
					state.toggle()
					form.reset()

					PROPERTY_SUCCESS.EDIT()

					onRefetch()
				}
			},
		})

	const [deleteMutation, { loading: isDeleteLoading }] =
		useDeletePropertyMutation({
			...APOLLO_OPTIONS,
			onCompleted: ({ deleteProperty }) => {
				if (deleteProperty) {
					PROPERTY_SUCCESS.DELETE()

					onRefetch()
				}
			},
		})

	const open = (propertyId?: number) => {
		getQuery({
			variables: {
				propertyId,
			},
		})
		state.toggle()
	}

	const onDelete = (propertyId: number) =>
		deleteMutation({
			variables: {
				propertyId,
			},
		})

	const onSubmit: SubmitHandler<EditPropertyInput> = async (input) => {
		const validationErrors = validateExtraErrors(input)

		const hasErrors = Object.values(validationErrors).some((val) =>
			Array.isArray(val)
				? val.some((r) => Object.values(r).some(Boolean))
				: Boolean(val)
		)

		if (hasErrors) {
			setErrors(validationErrors)
			return
		}

		setErrors({})

		input = {
			...input,
			features: input.features.filter(Boolean),
			rooms: input.rooms.map((room) => ({
				...room,
				new_files: room.new_files?.filter(Boolean),
				features: room.features.filter(Boolean),
			})),
			new_files: input.new_files?.filter(Boolean),
		}

		if (!input.new_files?.length) {
			delete input.new_files
		}

		editPropertyMutation({ variables: { input } })
	}

	const onClick = () => {
		const values = form.getValues()
		const validationErrors = validateExtraErrors(values)

		setErrors(validationErrors)
		setIsSubmitted(true)
	}

	const [query, setQuery] = useState('')
	const debouncedQuery = useDebounce(query, 300)
	const [suggestions, setSuggestions] = useState<string[]>([])

	useEffect(() => {
		if (!debouncedQuery || debouncedQuery.length < 2) {
			setSuggestions([])
			return
		}

		const fetchSuggestions = async () => {
			try {
				const ymaps = await initializeYmaps()
				const res = await ymaps.geocode(query, { results: 5 })
				const geoObjects = res.geoObjects.toArray()

				const values = geoObjects
					.filter((obj: any) => obj.geometry)
					.map((obj: any) => obj.getAddressLine())

				return setSuggestions(values)
			} catch (e) {
				console.error('Yandex suggest error:', e)
			}
		}

		fetchSuggestions()
	}, [debouncedQuery])

	const handleLocation = (value: string) => setQuery(value)

	const onLocation = async (selected: string) => {
		setQuery(selected)
		setSuggestions([])

		try {
			const ymaps = await initializeYmaps()
			const res = await ymaps.geocode(selected)
			const obj = res.geoObjects.get(0)
			if (!obj || !obj.geometry) return

			const [lat, lng] = obj.geometry.getCoordinates()

			const city =
				obj.getLocalities()?.[0] ||
				obj._xalEntities?.locality ||
				obj.getAddressLine() ||
				''

			form.setValue('location.lat', lat.toString())
			form.setValue('location.lng', lng.toString())
			form.setValue('location.country', obj.getCountry() ?? '')
			form.setValue('location.city', city)
			form.setValue('location.full_address', obj.getAddressLine())
		} catch (err) {
			console.error('Yandex geocode error:', err)
		}
	}

	const posterUrlMap = useMemo(() => new Map<File, string>(), [])
	const bannerUrlMap = useMemo(() => new Map<File, string>(), [])
	const fileUrlMap = useMemo(() => new Map<File, string>(), [])

	const oldPoster = form.watch('old_poster')?.id || ''
	const oldBanner = form.watch('old_banner')?.id || ''
	const oldFiles = form.watch('old_files') || []
	const newPoster = form.watch('new_poster')
	const newBanner = form.watch('new_banner')
	const newFiles = form.watch('new_files') || []

	const media = useMemo(() => {
		let poster = oldPoster
		if (newPoster instanceof File) {
			if (!posterUrlMap.has(newPoster)) {
				posterUrlMap.set(newPoster, URL.createObjectURL(newPoster))
			}
			poster = posterUrlMap.get(newPoster)!
		}

		let banner = oldBanner
		if (newBanner instanceof File) {
			if (!bannerUrlMap.has(newBanner)) {
				bannerUrlMap.set(newBanner, URL.createObjectURL(newBanner))
			}
			banner = bannerUrlMap.get(newBanner)!
		}

		let files: (string | null)[] = []

		const allFiles = [...oldFiles, ...newFiles]
		files = allFiles.filter(Boolean).map((f) => {
			if (f instanceof File) {
				return f
			}

			return f.filename_disk ?? ''
		})

		if (!files.includes('') && files.length < 20) {
			files.push('')
		}

		return { poster, banner, files }
	}, [
		newPoster,
		newBanner,
		newFiles,
		oldPoster,
		oldBanner,
		oldFiles,
		fileUrlMap,
	])

	useEffect(() => {
		if (!isSubmitted) {
			return
		}

		const values = form.getValues()
		const validationErrors = validateExtraErrors(values)

		setErrors(validationErrors)
	}, [values, isSubmitted])

	return {
		errors,
		data: {
			property: data?.propertyForEdit.property,
			categories: data?.propertyForEdit.categories || [],
			directions: data?.propertyForEdit.directions || [],
			property_features: data?.propertyForEdit.property_features || [],
			room_features: data?.propertyForEdit.room_features || [],
			beds: data?.propertyForEdit.beds || [],
		},
		media,
		location: { query, handleLocation, onLocation, suggestions },
		state,
		open,
		onDelete,
		isDeleteLoading,
		form: {
			...form,
			onSubmit,
			onClick,
			isQueryLoading,
			isMutationLoading,
		},
		accordionForm,
		roomForm,
	}
}
