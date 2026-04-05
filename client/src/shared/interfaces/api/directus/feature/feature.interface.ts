import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IFeatures extends IClassName {
	features: IFeature[]
}

export interface IFeatureItem {
	name: string
	slug: string
}

export interface IFeature {
	name: string
	items: IFeatureItem[]
}
