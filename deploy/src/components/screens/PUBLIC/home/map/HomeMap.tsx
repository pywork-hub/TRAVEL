import { INTERNAL_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './HomeMap.module.scss'

const HomeMap: FC<IHomePage> = ({ page, className }) => {
	return (
		<section
			id={INTERNAL_ROUTE.ADDRESS}
			className={formatClassName([styles.section, className])}
		>
			<Container className={styles.wrapper}>
				<div className={styles.box}>
					<h3 className={styles.heading}>На карте</h3>
					<p className={styles.description}>{page.location.full_address}</p>
					<iframe
						className={styles.map}
						width="100%"
						height="400"
						src={`https://yandex.ru/map-widget/v1/?ll=${page.location.lng},${page.location.lat}&z=16&pt=${page.location.lng},${page.location.lat}&lang=ru_RU`}
						allowFullScreen
					/>
				</div>
			</Container>
		</section>
	)
}

export default HomeMap
