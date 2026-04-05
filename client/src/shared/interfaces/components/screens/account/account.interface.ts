import type { AccountDashboardQuery } from '@/__generated__/directus/output'
import type { UpdatePriceInput } from '@/__generated__/server/output'
import type { Dispatch, SetStateAction } from 'react'
import type { SubmitHandler } from 'react-hook-form'

export interface IAccountDashboard {
	dashboard: AccountDashboardQuery['dashboard'][0]
}

export interface IAccountDashboardProperty extends IAccountDashboard {
	properties: AccountDashboardQuery['properties']
	open: (propertyId?: number | undefined) => void
	onProperty: (id: string) => void
	onDelete: (propertyId: number) => void
	isDeleteLoading: boolean
}

export interface IAccountPricesForm {
	isLoading: boolean
	groups: {
		room: number
		prices: UpdatePriceInput[]
	}[]
	onSubmit: SubmitHandler<UpdatePriceInput[]>
	isChanged: boolean
	setIsChanged: Dispatch<SetStateAction<boolean>>
}
