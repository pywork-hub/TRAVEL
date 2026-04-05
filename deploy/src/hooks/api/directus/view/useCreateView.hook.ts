import { useCreateViewMutation } from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import { useEffect } from 'react'

export const useCreateView = ({ subdomain, page }: IHomePage) => {
	const [createViewMutation] = useCreateViewMutation({
		...APOLLO_OPTIONS,
		variables: {
			data: {
				subdomain,
				property_id: +page.id,
			},
		},
	})

	useEffect(() => {
		createViewMutation()
	}, [])
}
