import type { PropertyFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IProperty extends IClassName {
	property: PropertyFragment
	price: number
}
