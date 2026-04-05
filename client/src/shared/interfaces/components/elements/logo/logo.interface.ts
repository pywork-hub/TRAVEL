import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { IImage } from '../../common/image/image.interface'

export interface ILogo
	extends Pick<IImage, 'width' | 'height' | 'decoding' | 'loading'>,
		IClassName {}
