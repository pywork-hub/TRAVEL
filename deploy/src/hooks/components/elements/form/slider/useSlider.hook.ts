import type { ISlider } from '@/shared/interfaces/components/elements/form/slider/slider.interface'
import { useCallback, useRef } from 'react'

export const useSlider = ({ step, min, max }: ISlider) => {
	const ref = useRef<HTMLDivElement>(null)

	const snapToStep = (value: number) => Math.round(value / step) * step

	const calcValueFromPosition = useCallback(
		(clientX: number) => {
			const slider = ref.current

			if (!slider) return min.limit

			const rect = slider.getBoundingClientRect()
			const pct = (clientX - rect.left) / rect.width
			const rawValue = min.limit + pct * (max.limit - min.limit)

			return Math.min(max.limit, Math.max(min.limit, snapToStep(rawValue)))
		},
		[min.limit, max.limit, step]
	)

	const moveThumb = (e: PointerEvent, type: 'min' | 'max') => {
		const value = calcValueFromPosition(e.clientX)

		if (type === 'min') {
			const currentMax = max.value ?? max.limit

			if (value >= currentMax) return

			min.onChange({
				target: { value } as any,
			} as any)
		}

		if (type === 'max') {
			const currentMin = min.value ?? min.limit

			if (value <= currentMin) return

			max.onChange({
				target: { value } as any,
			} as any)
		}
	}

	const onDrag = (type: 'min' | 'max') => (e: React.PointerEvent) => {
		e.preventDefault()

		const handleMove = (moveEvent: PointerEvent) => moveThumb(moveEvent, type)

		const handleUp = () => {
			window.removeEventListener('pointermove', handleMove)
			window.removeEventListener('pointerup', handleUp)
		}

		window.addEventListener('pointermove', handleMove)
		window.addEventListener('pointerup', handleUp)
	}

	const minValue = min.value ?? min.limit
	const maxValue = max.value ?? max.limit

	const minPct = ((minValue - min.limit) / (max.limit - min.limit)) * 100
	const maxPct = ((maxValue - min.limit) / (max.limit - min.limit)) * 100

	return {
		ref,
		minPct,
		maxPct,
		onDrag,
	}
}
