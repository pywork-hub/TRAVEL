import type {
	CurrentDirectionQuery,
	DirectionQuery,
} from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface ICurrentDirection extends IClassName {
	direction: CurrentDirectionQuery['directions'][0]
}

export interface ICurrentDirectionCatalog extends ICurrentDirection {
	pricesIds: string[]
	count: number
}

export interface IDirection {
	direction: DirectionQuery['directions_by_id']
}
