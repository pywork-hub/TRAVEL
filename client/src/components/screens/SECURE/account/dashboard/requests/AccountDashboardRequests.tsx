import Loader from '@/components/elements/loader/Loader'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import Request from '@/components/parts/request/Request'
import { useRequests } from '@/hooks/api/directus/request/useRequests.hook'
import type { IAccountDashboard } from '@/shared/interfaces/components/screens/account/account.interface'
import type { FC } from 'react'
import styles from './AccountDashboardRequests.module.scss'

const AccountDashboardRequests: FC<IAccountDashboard> = ({ dashboard }) => {
	const { requests, isLoading, getMore } = useRequests({ dashboard })

	return (
		<div className={styles.box}>
			<h2 className={styles.heading}>Новые заявки</h2>
			<div className={styles.catalog}>
				<ul className={styles.requests}>
					{requests.map((request) => (
						<Request
							key={request.id}
							className={styles.request}
							request={request}
						/>
					))}
				</ul>
				{dashboard.allRequests.length > dashboard.requests.length &&
					(isLoading ? (
						<div className={styles.more}>
							<Loader className={styles.loader} />
						</div>
					) : (
						<button className={styles.more} onClick={getMore}>
							<ListPlusIcon />
							<span>Загрузить еще</span>
						</button>
					))}
			</div>
		</div>
	)
}

export default AccountDashboardRequests
