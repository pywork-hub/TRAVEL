export type TypeFileSettings = {
	width?: number
	height?: number
	quality?: number
	format?: 'auto' | 'jpg' | 'png' | 'webp' | 'tiff'
	fit?: 'cover' | 'contain' | 'inside' | 'outside'
	withoutEnlargement?: boolean
}
