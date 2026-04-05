import type { ISliderHook } from '@/shared/interfaces/hooks/components/elements/slider/slider.interface'
import { useRef, useState } from 'react'

export const useSlider = ({ perPage, count, gap }: ISliderHook) => {
	const [step, setStep] = useState(0)
	const [isAnimating, setAnimating] = useState(false)

	const ref = useRef<HTMLUListElement>(null)

	const isFirst = step === 0
	const isEnd = step >= count - perPage

	const slideTo = (toStep: number) => {
		const slider = ref.current
		if (!slider) return

		let offset = 0

		for (let i = 0; i < toStep; i++) {
			const child = slider.children[i] as HTMLElement
			offset += child.offsetWidth + gap
		}

		setAnimating(true)

		slider.style.transform = `translateX(-${offset}px)`
		slider.style.transition = `transform 0.5s ease`

		const onEnd = () => {
			setAnimating(false)
			slider.removeEventListener('transitionend', onEnd)
		}

		slider.addEventListener('transitionend', onEnd)
	}

	const onPrev = () => {
		if (isAnimating || isFirst) return

		const newStep = step - 1
		setStep(newStep)
		slideTo(newStep)
	}

	const onNext = () => {
		if (isAnimating || isEnd) return

		const newStep = step + 1
		setStep(newStep)
		slideTo(newStep)
	}

	const goTo = (step: number) => {
		if (isAnimating) return

		setStep(step)
		slideTo(step)
	}

	return {
		step,
		goTo,
		isFirst,
		isEnd,
		isAnimating,
		ref,
		onPrev,
		onNext,
	}
}
