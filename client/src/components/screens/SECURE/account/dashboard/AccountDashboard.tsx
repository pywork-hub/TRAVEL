'use client'

import { SECURE_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import NotFound from '@/components/screens/PUBLIC/not-found/NotFound'
import AccountSidebar from '@/components/templates/account-sidebar/AccountSidebar'
import EditPropertyForm from '@/components/templates/form/edit-property/EditPropertyForm'
import { useAccountDashboard } from '@/hooks/api/directus/user/useAccountDashboard.hook'
import { useEditProperty } from '@/hooks/api/server/property/useEditProperty.hook'
import type { FC } from 'react'
import styles from './AccountDashboard.module.scss'
import AccountDashboardAnalytics from './analytics/AccountDashboardAnalytics'
import AccountDashboardProperty from './property/AccountDashboardProperty'
import AccountDashboardRequests from './requests/AccountDashboardRequests'
import AccountDashboardReviews from './reviews/AccountDashboardReviews'

const AccountDashboard: FC = () => {
	const { isFirstLoading, user, dashboard, properties, onProperty, onRefetch } =
		useAccountDashboard()

	const {
		open,
		state,
		location,
		form,
		accordionForm,
		roomForm,
		media,
		data,
		errors,
		onDelete,
		isDeleteLoading,
	} = useEditProperty(onRefetch)

	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				{isFirstLoading ? (
					<div className={styles.loader}>
						<Loader />
					</div>
				) : user ? (
					<>
						<AccountSidebar user={user} path={SECURE_ROUTE.ACCOUNT.DASHBOARD} />
						<div className={styles.dashboard}>
							<div className={styles.head}>
								<h2 className={styles.heading}>Мои объекты</h2>
								<button
									ref={state.buttonRef}
									className={styles.create}
									onClick={() => open()}
								>
									<ListPlusIcon />
									<span>Добавить объект</span>
								</button>
							</div>
							{dashboard && (
								<>
									<div className={styles.top}>
										<AccountDashboardProperty
											dashboard={dashboard}
											properties={properties}
											open={open}
											onProperty={onProperty}
											onDelete={onDelete}
											isDeleteLoading={isDeleteLoading}
										/>
										<AccountDashboardAnalytics dashboard={dashboard} />
									</div>
									{(dashboard.requests.length > 0 ||
										dashboard.reviews.length > 0) && (
										<div className={styles.catalog}>
											{dashboard.requests.length > 0 && (
												<AccountDashboardRequests dashboard={dashboard} />
											)}
											{dashboard.reviews.length > 0 && (
												<AccountDashboardReviews dashboard={dashboard} />
											)}
										</div>
									)}
								</>
							)}
						</div>
						{state.isShow && (
							<EditPropertyForm
								data={data as any}
								state={state}
								location={location}
								form={form}
								accordionForm={accordionForm}
								roomForm={roomForm}
								media={media}
								errors={errors}
							/>
						)}
					</>
				) : (
					<NotFound />
				)}
			</Container>
		</section>
	)
}

export default AccountDashboard
