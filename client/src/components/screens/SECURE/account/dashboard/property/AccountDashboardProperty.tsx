import Image from '@/components/common/image/Image'
import Select from '@/components/elements/form/select/Select'
import Loader from '@/components/elements/loader/Loader'
import PencilIcon from '@/components/icons/other/PencilIcon'
import TrashIcon from '@/components/icons/other/TrashIcon'
import type { IAccountDashboardProperty } from '@/shared/interfaces/components/screens/account/account.interface'
import { formatFile } from '@/utils/formats/file/format-file.util'
import type { FC } from 'react'
import styles from './AccountDashboardProperty.module.scss'

const AccountDashboardProperty: FC<IAccountDashboardProperty> = ({
	dashboard,
	properties,
	open,
	onProperty,
	onDelete,
	isDeleteLoading,
}) => {
	return (
		<div className={styles.wrapper}>
			<Select
				className={styles.select}
				toggleClassName={styles.toggle}
				listClassName={styles.list}
				buttonClassName={styles.button}
				options={properties.map((property) => ({
					label: `${property.category.name_singular} ${property.name}`,
					value: property.id,
				}))}
				value={dashboard.id}
				onChange={(value) => onProperty(value)}
			/>
			<div className={styles.box}>
				<div className={styles.head}>
					<div className={styles.avatar}>
						<Image
							{...formatFile(dashboard.poster, {
								width: 290,
								height: 280,
							})}
							decoding="async"
							loading="lazy"
						/>
					</div>
					<div className={styles.info}>
						<span className={styles.number}>Номер: {dashboard.id}</span>
						<h4 className={styles.heading}>
							{dashboard.category.name_singular} {dashboard.name}
						</h4>
						<p className={styles.location}>{dashboard.location.full_address}</p>
					</div>
				</div>
				<ul className={styles.terms}>
					<li className={styles.term}>
						<span className={styles.count}>{dashboard.views_func.count}</span>
						<span className={styles.label}>просмотра</span>
					</li>
					<li className={styles.term}>
						<span className={styles.count}>{dashboard.allRequests.length}</span>
						<span className={styles.label}>заявки</span>
					</li>
				</ul>
				<div className={styles.buttons}>
					<button className={styles.edit} onClick={() => open(+dashboard.id)}>
						<PencilIcon />
						<span>Редактировать объект</span>
					</button>
					{isDeleteLoading ? (
						<div className={styles.delete}>
							<Loader className={styles.loader} />
						</div>
					) : (
						<button
							className={styles.delete}
							onClick={() => onDelete(+dashboard.id)}
						>
							<TrashIcon />
						</button>
					)}
				</div>
			</div>
		</div>
	)
}

export default AccountDashboardProperty
