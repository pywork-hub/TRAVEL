import type { IButton } from '@/shared/interfaces/common/button/button.interface'
import type { IImage } from '@/shared/interfaces/components/common/image/image.interface'

export type TypeNetwork = {
	side: 'left' | 'right'
	image: IImage
	heading: string
	description?: string
	button: IButton
}
