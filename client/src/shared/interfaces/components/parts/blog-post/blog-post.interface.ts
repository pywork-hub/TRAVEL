import type { BlogPostFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IBlogPost extends IClassName {
	post: BlogPostFragment
	size: 'sm' | 'md' | 'lg'
}
