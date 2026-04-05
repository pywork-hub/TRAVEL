import { useState } from 'react'

export const useDirectionFilters = () => {
	const [isShow, setIsShow] = useState(false)

	const [state, setState] = useState<
		{
			isShow: boolean
			group: string
		}[]
	>([])

	const toggleShow = (groupName: string) => {
		setState((prev) => {
			const groupState = prev.find((g) => g.group === groupName)

			if (groupState) {
				return prev.map((g) =>
					g.group === groupName ? { ...g, isShow: !g.isShow } : g
				)
			}

			return [...prev, { group: groupName, isShow: true }]
		})
	}

	const isGroupOpened = (groupName: string) =>
		state.find((g) => g.group === groupName)?.isShow

	const prices = [
		{ name: 'До 2000 ₽', min: null, max: 1999 },
		{ name: '2000 - 5000 ₽', min: 2000, max: 4999 },
		{ name: '5000 - 10 000 ₽', min: 5000, max: 9999 },
		{ name: 'более 10 000 ₽', min: 10000, max: null },
	]

	return {
		isShow,
		setIsShow,
		prices,
		toggleShow,
		isGroupOpened,
	}
}
