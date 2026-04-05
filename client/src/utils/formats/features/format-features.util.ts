import type { IFeatures } from '@/shared/interfaces/components/elements/features/features.interface'

export const formatFeatures = ({ featureKey, features }: IFeatures) => {
	const groupedFeatures = features.reduce((acc, item) => {
		const feature = item[featureKey]

		if (!feature) return acc

		const groupName = feature.group_id?.name

		if (!acc[groupName]) acc[groupName] = []
		acc[groupName].push(feature)

		return acc
	}, {} as Record<string, { icon: string; name: string }[]>)

	return {
		features: Object.entries(groupedFeatures).map(([heading, items]) => ({
			heading,
			items,
		})),
	}
}
