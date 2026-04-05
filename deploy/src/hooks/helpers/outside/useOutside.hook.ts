import { useEffect, useRef, useState } from 'react'

export const useOutside = <T extends HTMLElement>() => {
	const [state, setState] = useState<{
		isShow: boolean
		id?: any
	}>({
		isShow: false,
		id: null,
	})

	const buttonRef = useRef<HTMLButtonElement>(null)
	const ref = useRef<T>(null)

	const toggle = (id?: any) =>
		setState((prev) => ({ id, isShow: !prev.isShow }))

	const handleClickOutside = (event: any) => {
		if (!ref.current || !buttonRef.current) return

		if (
			!ref.current.contains(event.target) &&
			!buttonRef.current.contains(event.target)
		) {
			setState({ id: null, isShow: false })
		}
	}

	useEffect(() => {
		document.addEventListener('click', handleClickOutside, true)

		return () => {
			document.removeEventListener('click', handleClickOutside, true)
		}
	})

	return { toggle, ref, buttonRef, ...state }
}
