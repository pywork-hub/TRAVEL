import type { ReviewFragment } from '@/__generated__/directus/output'

export interface IReviews {
	reviews: ReviewFragment[]
	reviewsCount: number
}
