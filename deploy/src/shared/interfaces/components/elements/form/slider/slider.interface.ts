import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { ChangeEvent } from 'react'

export interface ISlider extends IClassName {
	step: number
	min: {
		limit: number
		value: any
		onChange: (e: ChangeEvent<HTMLInputElement>) => void
	}
	max: {
		limit: number
		value: any
		onChange: (e: ChangeEvent<HTMLInputElement>) => void
	}
}
