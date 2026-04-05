'use client'

import { INTERNAL_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import NotebookPenIcon from '@/components/icons/other/NotebookPenIcon'
import Review from '@/components/parts/review/Review'
import Auth from '@/components/templates/auth/Auth'
import LeaveReviewForm from '@/components/templates/form/leave-review/LeaveReviewForm'
import { useReviews } from '@/hooks/api/directus/review/useReviews.hook'
import { useLeaveReview } from '@/hooks/api/server/review/useLeaveReview.hook'
import { useAuth } from '@/hooks/components/templates/auth/useAuth.hook'
import type { ICurrentPropertyReviews } from '@/shared/interfaces/components/screens/property/property.interface'
import { useUserStore } from '@/store/user/user.store'
import type { FC } from 'react'
import styles from './PropertyReviews.module.scss'

const PropertyReviews: FC<ICurrentPropertyReviews> = ({
	className,
	property,
	reviewsCount,
}) => {
	const {
		reviews,
		isLoading: isReviewsLoading,
		getMore,
	} = useReviews({ propertyId: property.id, reviews: property.reviews })

	const { state, form } = useLeaveReview({ id: +property.id })

	const { user } = useUserStore()

	const { isShow, auth } = useAuth({ initialType: 'login' })

	return (
		<>
			<section
				id={INTERNAL_ROUTE.CURRENT_PROPERTY.REVIEWS}
				className={className}
			>
				<Container className={styles.wrapper}>
					<div className={styles.box}>
						<div className={styles.top}>
							<div className={styles.head}>
								<h3 className={styles.heading}>Отзывы ({reviewsCount})</h3>
								<span className={styles.average}>
									{property.average_rating || 0}
								</span>
							</div>
							<button
								className={styles.button}
								onClick={user ? state.toggle : auth.toggle}
							>
								<span>Оставить отзыв</span>
								<NotebookPenIcon />
							</button>
						</div>
						{reviews.length > 0 && (
							<ul className={styles.reviews}>
								{reviews.map((review, index) => (
									<Review
										key={index}
										className={styles.review}
										review={review}
									/>
								))}
							</ul>
						)}
						{reviewsCount > reviews.length &&
							(isReviewsLoading ? (
								<div className={styles.more} onClick={getMore}>
									<Loader className={styles.loader} />
								</div>
							) : (
								<button className={styles.more} onClick={getMore}>
									<ListPlusIcon />
									<span>Загрузить еще</span>
								</button>
							))}
					</div>
				</Container>
			</section>
			{!user
				? isShow && <Auth {...auth} />
				: state.isShow && <LeaveReviewForm state={state} form={form} />}
		</>
	)
}

export default PropertyReviews
