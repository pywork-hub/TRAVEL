export const inRangeMath = (
	queryMin: number | null,
	queryMax: number | null,
	featureMin: number | null,
	featureMax: number | null
) => {
	const qMin = queryMin ?? -Infinity
	const qMax = queryMax ?? Infinity
	const fMin = featureMin ?? -Infinity
	const fMax = featureMax ?? Infinity

	return qMin >= fMin && qMax <= fMax
}
