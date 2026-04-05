'use client'

import { SECURE_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Select from '@/components/elements/form/select/Select'
import Loader from '@/components/elements/loader/Loader'
import NotFound from '@/components/screens/PUBLIC/not-found/NotFound'
import AccountSidebar from '@/components/templates/account-sidebar/AccountSidebar'
import { useAccountPrices } from '@/hooks/api/directus/user/useAccountPrices.hook'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './AccountPrices.module.scss'
import AccountPricesForm from './form/AccountPricesForm'

const AccountPrices: FC = () => {
	const {
		isPricesLoading,
		isLoading,
		groups,
		onSubmit,
		isChanged,
		setIsChanged,
		year,
		initialYear,
		dashboard,
		properties,
		isFirstLoading,
		user,
		onProperty,
		onTab,
	} = useAccountPrices()

	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				{isFirstLoading ? (
					<div className={styles.container}>
						<Loader className={styles.loader} />
					</div>
				) : user && dashboard ? (
					<>
						<AccountSidebar user={user} path={SECURE_ROUTE.ACCOUNT.PRICES} />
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
							<ul className={styles.tabs}>
								{[initialYear, initialYear + 1].map((y, index) => (
									<li key={index}>
										{y === year ? (
											<div
												className={formatClassName([
													styles.tab,
													styles.current,
												])}
											>
												Цены {y}
											</div>
										) : (
											<button className={styles.tab} onClick={() => onTab(y)}>
												Цены {y}
											</button>
										)}
									</li>
								))}
							</ul>
							<div className={styles.box}>
								{isPricesLoading ? (
									<Loader className={styles.loader} />
								) : (
									<AccountPricesForm
										key={dashboard.id + '-' + year}
										isLoading={isLoading}
										isChanged={isChanged}
										setIsChanged={setIsChanged}
										onSubmit={onSubmit}
										groups={groups}
									/>
								)}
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

export default AccountPrices
