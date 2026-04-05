import type { CurrentPropertyQuery } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface ICurrentProperty extends IClassName {
	property: CurrentPropertyQuery['properties'][0]
	styles?: {
		readonly [key: string]: string
	}
}
