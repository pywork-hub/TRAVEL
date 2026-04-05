import { ACCOUNT_EDIT_PROPERTY_TIMES } from '@/base/content/account/account-properties.base'

export const formatTime = (time: string | Date) => {
	const date = new Date(time)

	const minutes = date.getMinutes() < 30 ? 0 : 30
	date.setMinutes(minutes, 0, 0)

	const option = ACCOUNT_EDIT_PROPERTY_TIMES.find((t) => {
		const tDate = new Date(t.value)
		return (
			tDate.getHours() === date.getHours() &&
			tDate.getMinutes() === date.getMinutes()
		)
	})

	return option?.value ?? date.toString()
}
