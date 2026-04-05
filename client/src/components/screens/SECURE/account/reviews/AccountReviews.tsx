'use client'

import { SECURE_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Select from '@/components/elements/form/select/Select'
import Loader from '@/components/elements/loader/Loader'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import Review from '@/components/parts/review/Review'
import NotFound from '@/components/screens/PUBLIC/not-found/NotFound'
import AccountSidebar from '@/components/templates/account-sidebar/AccountSidebar'
import { useAccountReviews } from '@/hooks/api/directus/user/useAccountReviews.hook'
import { useAnswerReview } from '@/hooks/api/server/review/useAnswerReview.hook'
import type { FC } from 'react'
import styles from './AccountReviews.module.scss'

const AccountReviews: FC = () => {
	const {
		dashboard,
		setState,
		properties,
		user,
		isFirstLoading,
		isReviewsLoading,
		getMore,
		onProperty,
	} = useAccountReviews()

	const { reviewId, setReviewId, isAnswerLoading, form } =
		useAnswerReview(setState)

	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				{isFirstLoading ? (
					<div className={styles.container}>
						<Loader className={styles.loader} />
					</div>
				) : user && dashboard ? (
					<>
						<AccountSidebar user={user} path={SECURE_ROUTE.ACCOUNT.REVIEWS} />
						<div className={styles.dashboard}>
							<h1 className={styles.heading}>Отзывы</h1>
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
							<div className={styles.catalog}>
								{dashboard.reviews.length > 0 ? (
									<ul className={styles.reviews}>
										{dashboard.reviews.map((review, index) => (
											<Review
												key={index}
												className={styles.review}
												review={review}
												isLoading={isAnswerLoading}
												isForm={reviewId === review.id}
												onReply={() => {
													setReviewId(review.id)
													form.reset()
												}}
												form={form}
											/>
										))}
									</ul>
								) : (
									<div className={styles.container}>
										<p className={styles.empty}>Ничего не найдено</p>
									</div>
								)}
								{dashboard.allReviews.length > dashboard.reviews.length &&
									(isReviewsLoading ? (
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
					</>
				) : (
					<NotFound />
				)}
			</Container>
		</section>
	)
}

export default AccountReviews
