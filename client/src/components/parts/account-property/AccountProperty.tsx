import Image from '@/components/common/image/Image'
import MapPinnedIcon from '@/components/icons/other/MapPinnedIcon'
import type { IAccountProperty } from '@/shared/interfaces/components/parts/account-property/account-property.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import type { FC } from 'react'
import styles from './AccountProperty.module.scss'

const AccountProperty: FC<IAccountProperty> = ({
	className,
	property,
	toggle,
	now,
}) => {
	const paidUntilDate = new Date(
		property.paid_until_func.year,
		property.paid_until_func.month - 1,
		property.paid_until_func.day,
		23,
		59,
		59
	)

	const isActive = paidUntilDate > now

	return (
		<li className={formatClassName([styles.property, className])}>
			<div className={styles.media}>
				<Image
					{...formatFile(property.files[0].directus_files_id, {
						width: 500,
						height: 500,
					})}
					decoding="async"
					loading="lazy"
				/>
			</div>
			<div className={styles.details}>
				{isActive ? (
					<div className={styles.paid}>
						{`Оплачено до ${property.paid_until_func.day}.${property.paid_until_func.month}.${property.paid_until_func.year}`}
					</div>
				) : (
					<div className={styles.expired}>Размещение истекло</div>
				)}
				<h5 className={styles.name}>
					{property.category.name_singular} "{property.name}"
				</h5>
				<div className={styles.location}>
					<MapPinnedIcon />
					<p>{property.location.full_address}</p>
				</div>
				<button className={styles.button} onClick={toggle}>
					Продлить
				</button>
			</div>
		</li>
	)
}

export default AccountProperty
