import type {
	BlogPageQuery,
	BlogPostFragment,
	RubricFragment,
} from '@/__generated__/directus/output'

export interface IBlogRubrics {
	rubrics: BlogPageQuery['rubrics']
	rubric?: RubricFragment
}

export interface IBlogPosts {
	posts: BlogPostFragment[]
	count: number
}
