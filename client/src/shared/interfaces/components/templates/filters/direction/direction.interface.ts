import type { IFeatures } from '@/shared/interfaces/api/directus/feature/feature.interface'
import { SetStateAction } from 'react'

export interface IDirectionFilters extends IFeatures {
	query: {
		page: number
		rating: number | null
		features: string[]
		price: {
			min: number | null
			max: number | null
		}
	}
	setQuery: (
		value: SetStateAction<{
			page: number
			rating: number | null
			features: string[]
			price: {
				min: number | null
				max: number | null
			}
		}>
	) => void
}
