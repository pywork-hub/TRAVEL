import { useCreateViewMutation } from '@/__generated__/server/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import type { IId } from '@/shared/interfaces/common/id/id.interface'
import { useEffect } from 'react'

export const useCreateView = ({ id }: IId) => {
	const [createViewMutation] = useCreateViewMutation({
		...APOLLO_OPTIONS,
		variables: {
			data: {
				property_id: id,
			},
		},
	})

	useEffect(() => {
		createViewMutation()
	}, [])
}
