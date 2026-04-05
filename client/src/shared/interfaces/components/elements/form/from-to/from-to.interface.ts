import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { ChangeEvent } from 'react'

export interface IFromTo extends IClassName {
	min: {
		inputClassName?: string
		placeholder?: string
		value: any
		onChange: (e: ChangeEvent<HTMLInputElement>) => void
	}
	max: {
		inputClassName?: string
		placeholder?: string
		value: any
		onChange: (e: ChangeEvent<HTMLInputElement>) => void
	}
}
