import type { IButton } from '@/shared/interfaces/common/button/button.interface'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IBreadcrumb extends IClassName {
	items: IButton[]
}
