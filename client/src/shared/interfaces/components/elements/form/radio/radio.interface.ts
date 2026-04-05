import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IRadio extends IClassName {
	radioClassName?: string
	isSelected: boolean
	label: string
	onClick: () => void
}
