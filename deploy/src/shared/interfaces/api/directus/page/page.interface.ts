import type { HomePageQuery } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface ISubdomain {
	subdomain?: string
}

export interface IHomePage extends ISubdomain, IClassName {
	page: HomePageQuery['websites'][0]['property']
}
