import Container from '@/components/common/container/Container'
import Image from '@/components/common/image/Image'
import QueryForm from '@/components/templates/form/query/QueryForm'
import type { ICurrentDirection } from '@/shared/interfaces/api/directus/direction/direction.interface'
import { formatFile } from '@/utils/formats/file/format-file.util'
import type { FC } from 'react'
import styles from './DirectionAbout.module.scss'

const DirectionAbout: FC<ICurrentDirection> = ({ direction }) => {
	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				<div className={styles.box}>
					<Image
						{...formatFile(direction.banner, {
							width: 1600,
							height: 400,
						})}
						decoding="sync"
						loading="eager"
					/>
					<h1 className={styles.heading}>{direction.heading}</h1>
					<div className={styles.description}>{direction.description}</div>
					<QueryForm />
				</div>
			</Container>
		</section>
	)
}

export default DirectionAbout
