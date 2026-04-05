import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { PropsWithChildren } from 'react'

export interface ILogout extends PropsWithChildren<IClassName> {
	loaderClassName?: string
}
