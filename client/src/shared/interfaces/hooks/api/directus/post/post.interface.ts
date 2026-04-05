import type { BlogPostFragment } from '@/__generated__/directus/output'

export interface IPostsHook {
	posts: BlogPostFragment[]
	count: number
	rubric?: string
}
