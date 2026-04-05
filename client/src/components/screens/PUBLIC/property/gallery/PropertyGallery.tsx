'use client'

import { INTERNAL_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Image from '@/components/common/image/Image'
import SliderArrows from '@/components/elements/slider/arrows/SliderArrows'
import Slider from '@/components/elements/slider/Slider'
import { useSlider } from '@/hooks/components/elements/slider/useSlider.hook'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import FsLightbox from 'fslightbox-react'
import type { FC } from 'react'
import { useState } from 'react'
import styles from './PropertyGallery.module.scss'

const PropertyGallery: FC<ICurrentProperty> = ({ className, property }) => {
	const { ref, ...slider } = useSlider({
		gap: 16,
		perPage: 4,
		count: property.files.length,
	})

	const [isShow, setIsShow] = useState(false)
	const [currentIndex, setCurrentIndex] = useState(0)

	const slides = property.files.map(
		({ directus_files_id }) =>
			formatFile(directus_files_id, { width: 1920, height: 1080 }).src
	)

	const openLightbox = (index: number) => {
		setCurrentIndex(index)
		setIsShow((prev) => !prev)
	}

	return (
		<section
			id={INTERNAL_ROUTE.CURRENT_PROPERTY.GALLERY}
			className={formatClassName([styles.section, className])}
		>
			<Container className={styles.wrapper}>
				<div className={styles.slider}>
					<Slider className={styles.items} ref={ref}>
						{property.files.map(({ directus_files_id }, index) => (
							<li
								className={styles.item}
								key={index}
								onClick={() => openLightbox(index)}
							>
								<Image
									{...formatFile(directus_files_id, {
										width: 350,
										height: 350,
									})}
									decoding="async"
									loading="lazy"
									style={{ cursor: 'pointer' }}
								/>
							</li>
						))}
					</Slider>
					<SliderArrows
						prevClassName={styles.prev}
						nextClassName={styles.next}
						{...slider}
					/>
				</div>
				<FsLightbox
					toggler={isShow}
					sources={slides}
					slide={currentIndex + 1}
					onClose={() => setIsShow((prev) => !prev)}
				/>
			</Container>
		</section>
	)
}

export default PropertyGallery
