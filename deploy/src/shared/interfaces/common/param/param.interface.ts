export interface ISlugOptional {
	slug?: string
}

export interface ISlug {
	slug: string
}

export interface ISlugParams {
	params: Promise<ISlugOptional>
}

export interface IDirectionSearchParams {
	searchParams?: {
		rating: string
		features: string
		page: string
		price_min: string
		price_max: string
	}
}

export interface IDirectionParams {
	params: Promise<ISlugOptional>
	searchParams: Promise<IDirectionSearchParams['searchParams']>
}
