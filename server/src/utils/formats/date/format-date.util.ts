export const formatDate = (date: string) => {
	const [y, m, d] = date.split('-').map(Number)

	const month = String(m).padStart(2, '0')
	const day = String(d).padStart(2, '0')

	return `${y}-${month}-${day}`
}
