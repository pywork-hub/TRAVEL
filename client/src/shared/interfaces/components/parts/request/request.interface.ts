import type { RequestFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IRequest extends IClassName {
	request: RequestFragment
	excludedStatus?: string
	isLoading?: boolean
	onStatus?: (requestId: string, status: string) => void
}
