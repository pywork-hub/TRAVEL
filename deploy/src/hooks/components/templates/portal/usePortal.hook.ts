import { useEffect, useState } from 'react'

export const usePortal = () => {
	const [portal, setPortal] = useState<HTMLElement | null>(null)

	useEffect(() => {
		setPortal(document.getElementById('portal'))
	}, [])

	return {
		portal,
	}
}
