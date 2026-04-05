'use client'

import { ACCOUNT_REQUESTS_TABS_BASE } from '@/base/content/account/account-requests.base'
import { SECURE_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import Request from '@/components/parts/request/Request'
import NotFound from '@/components/screens/PUBLIC/not-found/NotFound'
import AccountSidebar from '@/components/templates/account-sidebar/AccountSidebar'
import { useAccountRequests } from '@/hooks/api/directus/user/useAccountRequests.hook'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './AccountRequests.module.scss'

const AccountRequests: FC = () => {
	const {
		tab,
		user,
		catalog,
		isRequestsLoading,
		isStatusLoading,
		isFirstLoading,
		onTab,
		getMore,
		onStatus,
	} = useAccountRequests()

	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				{isFirstLoading ? (
					<div className={styles.container}>
						<Loader className={styles.loader} />
					</div>
				) : user ? (
					<>
						<AccountSidebar user={user} path={SECURE_ROUTE.ACCOUNT.REQUESTS} />
						<div className={styles.dashboard}>
							<h1 className={styles.heading}>Мои заявки</h1>
							<ul className={styles.tabs}>
								{ACCOUNT_REQUESTS_TABS_BASE.map(({ label, value }, index) => (
									<li key={index} className={styles.item}>
										{value === tab ? (
											<div
												className={formatClassName([
													styles.tab,
													styles.current,
												])}
											>
												{label}
											</div>
										) : (
											<button
												className={styles.tab}
												onClick={() => onTab(value)}
											>
												{label}
											</button>
										)}
									</li>
								))}
							</ul>
							<div className={styles.catalog}>
								{catalog.requests.length > 0 ? (
									<ul className={styles.requests}>
										{catalog.requests.map((request, index) => (
											<Request
												key={index}
												className={styles.request}
												request={request}
												excludedStatus={tab}
												isLoading={isStatusLoading}
												onStatus={onStatus}
											/>
										))}
									</ul>
								) : (
									<div className={styles.container}>
										<p className={styles.empty}>Ничего не найдено</p>
									</div>
								)}
								{catalog.allRequests.length > catalog.requests.length &&
									(isRequestsLoading ? (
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

export default AccountRequests
