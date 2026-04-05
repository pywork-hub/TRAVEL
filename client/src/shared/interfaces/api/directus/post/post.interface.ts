import type { CurrentPostQuery } from '@/__generated__/directus/output'

export interface ICurrentPost {
	post: CurrentPostQuery['posts'][0]
	relations?: any
}
