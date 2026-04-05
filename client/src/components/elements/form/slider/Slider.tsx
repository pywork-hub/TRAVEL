import { useSlider } from '@/hooks/components/elements/form/slider/useSlider.hook'
import type { ISlider } from '@/shared/interfaces/components/elements/form/slider/slider.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Slider.module.scss'

const Slider: FC<ISlider> = ({ className, step, min, max }) => {
	const { ref, minPct, maxPct, onDrag } = useSlider({ step, min, max })

	return (
		<div ref={ref} className={formatClassName([styles.slider, className])}>
			<div className={styles.track} />
			<div
				className={styles.range}
				style={{
					left: `${minPct}%`,
					width: `${maxPct - minPct > 100 ? 100 : maxPct - minPct}%`,
				}}
			/>
			<div
				className={styles.thumb}
				style={{ left: `${minPct < 0 ? 0 : minPct}%` }}
				onPointerDown={onDrag('min')}
			/>
			<div
				className={styles.thumb}
				style={{ left: `${maxPct > 100 ? 100 : maxPct}%` }}
				onPointerDown={onDrag('max')}
			/>
		</div>
	)
}

export default Slider
