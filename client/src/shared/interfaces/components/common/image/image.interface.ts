import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { DetailedHTMLProps, ImgHTMLAttributes } from 'react'

export interface IImage
	extends DetailedHTMLProps<
			ImgHTMLAttributes<HTMLImageElement>,
			HTMLImageElement
		>,
		IClassName {
	src: string
	decoding: 'async' | 'auto' | 'sync'
	loading: 'lazy' | 'eager'
	alt?: string
}
