import type { Image } from '@/__generated__/server/output'
import type { TypeFileSettings } from '@/shared/types/api/directus/file/file.type'

export const formatFile = (file: Image, settings?: TypeFileSettings) => {
	const params = new URLSearchParams()

	if (settings?.width) params.set('width', settings.width.toString())
	if (settings?.height) params.set('height', settings.height.toString())
	if (settings?.quality) params.set('quality', settings.quality.toString())
	if (settings?.fit) params.set('fit', settings.fit)
	if (settings?.withoutEnlargement)
		params.set('withoutEnlargement', settings.withoutEnlargement.toString())

	params.set('format', settings?.format ?? 'webp')

	return {
		src: `/storage/${file.filename_disk}?${params.toString()}`,
		width: settings?.width,
		height: settings?.height,
		alt: file.description ?? undefined,
	}
}
