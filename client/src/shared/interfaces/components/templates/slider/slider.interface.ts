import type {
	BlogPostFragment,
	CategoryLinkFragment,
	DirectionFragment,
	PostFragment,
	PropertyFragment,
	ReviewFragment,
	SliderFragment,
} from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface ISlider extends IClassName {
	headClassName?: string
	headingClassName?: string
	itemClassName?: string
	container?: 'disabled' | 'md' | 'lg' | 'full'
	button?: {
		label: string
		href: string
	}
	slider: Partial<SliderFragment> & {
		directions?: {
			directions_id: DirectionFragment
		}[]
		categories?: {
			categories_id: CategoryLinkFragment & {
				properties: (PropertyFragment & {
					prices: {
						price: number
					}[]
				})[]
				properties_func?: {
					count: number
				}
			}
		}[]
		properties?: {
			properties_id: PropertyFragment
		}[]
		properties_func?: {
			count: number
		}
		reviews?: ReviewFragment[]
		reviews_func?: {
			count: number
		}
		posts?: {
			posts_id: PostFragment
		}[]
		posts_func?: {
			count: number
		}
		blog_posts?: BlogPostFragment[]
		blog_posts_func?: {
			count: number
		}
	}
}
