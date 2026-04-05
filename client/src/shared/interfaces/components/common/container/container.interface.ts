import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { PropsWithChildren } from 'react'

export interface IContainer extends PropsWithChildren, IClassName {
	isDisabled?: boolean
	size?: 'disabled' | 'md' | 'lg' | 'full'
}
