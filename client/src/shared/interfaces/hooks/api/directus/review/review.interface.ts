import type { ReviewFragment } from '@/__generated__/directus/output'

export interface IReviewsHook {
	propertyId: string
	reviews: ReviewFragment[]
}
