export const mathRoomDates = (
	prices: {
		year: number
		month: number
		price: number
	}[]
) => {
	const sorted = [...prices].sort((a, b) => {
		if (a.year !== b.year) return a.year - b.year
		return a.month - b.month
	})

	const min = sorted[0]
	const max = sorted[sorted.length - 1]

	const existing = new Set(
		sorted.map((p) => `${p.year}-${String(p.month).padStart(2, '0')}`)
	)

	const missing = []

	let y = min.year
	let m = min.month

	while (y < max.year || (y === max.year && m <= max.month)) {
		const key = `${y}-${String(m).padStart(2, '0')}`

		if (!existing.has(key)) {
			missing.push({ year: y, month: m })
		}

		m++
		if (m > 12) {
			m = 1
			y++
		}
	}

	return {
		min,
		max,
		missing,
	}
}
