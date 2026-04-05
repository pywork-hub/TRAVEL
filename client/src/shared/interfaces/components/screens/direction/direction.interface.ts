import type { ICategories } from '@/shared/interfaces/api/directus/category/category.interface'
import type {
	ICurrentDirection as IApiCurrentDirection,
	ICurrentDirectionCatalog as IApiCurrentDirectionCatalog,
} from '@/shared/interfaces/api/directus/direction/direction.interface'
import type { IFeatures } from '@/shared/interfaces/api/directus/feature/feature.interface'
import type { IReviews } from '@/shared/interfaces/api/directus/review/review.interface'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface ICurrentDirections
	extends IApiCurrentDirectionCatalog,
		IReviews,
		ICategories,
		IFeatures {}

export interface ICurrentDirectionsCategories
	extends IApiCurrentDirection,
		ICategories,
		IClassName {}

export interface ICurrentDirectionsCatalog
	extends IApiCurrentDirectionCatalog,
		IFeatures,
		IClassName {}
