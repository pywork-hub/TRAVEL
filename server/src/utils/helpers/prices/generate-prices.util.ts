export const generatePrices = (priceValue: number) => {
	const now = new Date()

	const startYear = now.getFullYear()
	const startMonth = now.getMonth() + 1

	const endYear = startYear + 1
	const endMonth = 12

	const result: {
		year: number
		month: number
		price: number
	}[] = []

	let year = startYear
	let month = startMonth

	while (year < endYear || (year === endYear && month <= endMonth)) {
		result.push({
			year,
			month,
			price: priceValue,
		})

		month++
		if (month > 12) {
			month = 1
			year++
		}
	}

	return result
}
