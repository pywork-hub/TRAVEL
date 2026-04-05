import Loader from '@/components/elements/loader/Loader'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import Review from '@/components/parts/review/Review'
import { useReviews } from '@/hooks/api/directus/review/useReviews.hook'
import type { IAccountDashboard } from '@/shared/interfaces/components/screens/account/account.interface'
import type { FC } from 'react'
import styles from './AccountDashboardReviews.module.scss'

const AccountDashboardReviews: FC<IAccountDashboard> = ({ dashboard }) => {
	const { reviews, isLoading, getMore } = useReviews({
		propertyId: dashboard.id,
		reviews: dashboard.reviews,
	})

	return (
		<div className={styles.box}>
			<h2 className={styles.heading}>Недавние отзывы</h2>
			<div className={styles.catalog}>
				<ul className={styles.reviews}>
					{reviews.map((review, index) => (
						<Review key={index} className={styles.review} review={review} />
					))}
				</ul>
				{dashboard.allReviews.length > dashboard.reviews.length &&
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

export default AccountDashboardReviews
