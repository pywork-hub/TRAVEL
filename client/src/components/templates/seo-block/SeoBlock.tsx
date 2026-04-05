import Container from '@/components/common/container/Container'
import type { ISeoBlock } from '@/shared/interfaces/components/templates/seo-block/seo-block.interface'
import type { FC } from 'react'
import styles from './SeoBlock.module.scss'

const SeoBlock: FC<ISeoBlock> = ({ className, block }) => {
	return (
		<section className={className}>
			<Container>
				<div className={styles.box}>
					<div
						className={styles.description}
						dangerouslySetInnerHTML={{ __html: block.description }}
					/>
				</div>
			</Container>
		</section>
	)
}

export default SeoBlock
