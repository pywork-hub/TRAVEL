import type { ICategoriesLinks } from '@/shared/interfaces/api/directus/category/category.interface'
import type { IDirection } from '@/shared/interfaces/api/directus/direction/direction.interface'
import type { ICurrentProperty as IApiCurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'

export interface ICurrentPropertyReviews extends IApiCurrentProperty {
	reviewsCount: number
}

export interface ICurrentProperty
	extends ICurrentPropertyReviews,
		IDirection,
		ICategoriesLinks {}
