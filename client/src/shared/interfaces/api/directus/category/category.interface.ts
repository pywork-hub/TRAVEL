import type {
	CategoryFragment,
	CategoryLinkFragment,
} from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface ICategoriesLinks {
	categories: CategoryLinkFragment[]
}

export interface ICategories extends IClassName {
	categories: CategoryFragment[]
}
