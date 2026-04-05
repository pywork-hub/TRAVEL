import type { CatalogPropertyFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type {
	IUserStoreExist,
	IUserStoreState,
} from '@/shared/interfaces/store/user/user.interface'

export interface ICatalogProperty
	extends IUserStoreState,
		IUserStoreExist,
		IClassName {
	property: CatalogPropertyFragment
	price: number
}
