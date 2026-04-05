import type {
	BlogPageQuery,
	HomePageQuery,
} from '@/__generated__/directus/output'
import type { IRubric } from '@/shared/interfaces/api/directus/rubric/rubric.interface'

export interface IHomePage {
	page: HomePageQuery['home_page']
}

export interface IBlogPage extends IRubric {
	page: BlogPageQuery
}
