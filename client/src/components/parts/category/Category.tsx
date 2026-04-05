import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Image from '@/components/common/image/Image'
import ArrowRightIcon from '@/components/icons/other/ArrowRightIcon'
import type { ICategory } from '@/shared/interfaces/components/parts/category/category.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import Link from 'next/link'
import type { FC } from 'react'
import styles from './Category.module.scss'

const Category: FC<ICategory> = ({ className, category }) => {
	return (
		<li className={formatClassName([styles.category, className])}>
			<Link className={styles.link} href={PUBLIC_ROUTE.CATEGORY(category.slug)}>
				<Image
					{...formatFile(category.poster, {
						width: 290,
						height: 280,
					})}
					decoding="async"
					loading="lazy"
				/>
				<div className={styles.box}>
					<h4 className={styles.name}>{category.name_plural}</h4>
					<div className={styles.count}>
						<span>{category.properties_func.count} предложения</span>
						<ArrowRightIcon />
					</div>
				</div>
			</Link>
		</li>
	)
}

export default Category
