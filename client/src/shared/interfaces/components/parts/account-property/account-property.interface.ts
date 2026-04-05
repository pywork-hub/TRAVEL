import type { AccountPropertyFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IAccountProperty extends IClassName {
	now: Date
	property: AccountPropertyFragment
	toggle: () => void
}
