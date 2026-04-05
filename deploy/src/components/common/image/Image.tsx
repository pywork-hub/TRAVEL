import type { IImage } from '@/shared/interfaces/components/common/image/image.interface'
import type { FC } from 'react'

const Image: FC<IImage> = ({ ...image }) => {
	return <img {...image} />
}

export default Image
