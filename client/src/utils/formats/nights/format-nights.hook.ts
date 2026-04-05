export const formatNights = (nights: number) => {
	if (nights % 10 === 1 && nights % 100 !== 11) return 'ночь'
	if ([2, 3, 4].includes(nights % 10) && ![12, 13, 14].includes(nights % 100))
		return 'ночи'
	return 'ночей'
}
