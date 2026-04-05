'use client'

import { SECURE_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Loader from '@/components/elements/loader/Loader'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import XIcon from '@/components/icons/other/XIcon'
import AccountProperty from '@/components/parts/account-property/AccountProperty'
import NotFound from '@/components/screens/PUBLIC/not-found/NotFound'
import AccountSidebar from '@/components/templates/account-sidebar/AccountSidebar'
import PromocodeForm from '@/components/templates/form/promocode/PromocodeForm'
import Portal from '@/components/templates/portal/Portal'
import { useAccountPayment } from '@/hooks/api/directus/user/useAccountPayment.hook'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import type { FC } from 'react'
import styles from './AccountPayment.module.scss'

const AccountPayment: FC = () => {
	const {
		oldPrice,
		newPrice,
		promocode,
		setPromocode,
		form,
		isPromocodeLoading,
		isPayLoading,
		onPay,
		now,
		outside,
		user,
		isFirstLoading,
		isLoading,
		getMore,
		catalog,
	} = useAccountPayment()

	return (
		<section className={styles.section}>
			<Container className={styles.wrapper}>
				{isFirstLoading ? (
					<div className={styles.container}>
						<Loader className={styles.loader} />
					</div>
				) : user ? (
					<>
						<AccountSidebar user={user} path={SECURE_ROUTE.ACCOUNT.PAYMENT} />
						<div className={styles.dashboard}>
							<h1 className={styles.heading}>Оплата услуг</h1>
							<div className={styles.catalog}>
								{catalog.properties.length > 0 ? (
									<ul className={styles.properties}>
										{catalog.properties.map((property, index) => (
											<AccountProperty
												key={index}
												className={styles.property}
												property={property}
												toggle={() => outside.toggle(property.id)}
												now={now}
											/>
										))}
									</ul>
								) : (
									<p className={styles.empty}>Ничего не найдено</p>
								)}
								{catalog.count > catalog.properties.length &&
									(isLoading ? (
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
						</div>
						{outside.isShow && outside.id && (
							<Portal>
								<Container className={styles.overlay} size="full">
									<div ref={outside.ref} className={styles.box}>
										<div className={styles.head}>
											<h3 className={styles.label}>Оплатить услугу</h3>
											<button
												ref={outside.buttonRef}
												className={styles.close}
												onClick={outside.toggle}
											>
												<XIcon />
											</button>
										</div>
										{!promocode ? (
											<PromocodeForm
												form={{
													...form,
													isLoading: isPromocodeLoading,
												}}
											/>
										) : (
											<div className={styles.promocode}>
												<span className={styles.promotion}>
													{`Промокод применён: `}
													{promocode.isFixed ? (
														<>
															скидка <b>{formatPrice(promocode.value)}</b>
														</>
													) : (
														<>
															скидка <b>{promocode.value}%</b>
														</>
													)}
												</span>
												<button
													type="button"
													className={styles.remove}
													onClick={() => setPromocode(null)}
												>
													Удалить
												</button>
											</div>
										)}
										<div className={styles.payment}>
											<h5 className={styles.type}>Стандартное размещение</h5>
											<p className={styles.description}>
												Публикация стандартного объявления в каталоге сроком на
												1 год. Объявление публикуется автоматически сразу после
												оплаты.
											</p>
											<div className={styles.total}>
												<span>Итого</span>
												{!promocode ? (
													<span>{formatPrice(oldPrice)}</span>
												) : (
													<div className={styles.price}>
														<div className={styles.new}>
															{formatPrice(newPrice)}
														</div>
														<div className={styles.old}>
															{formatPrice(oldPrice)}
														</div>
													</div>
												)}
											</div>
											{isPayLoading ? (
												<div className={styles.pay}>
													<Loader className={styles.loader} />
												</div>
											) : (
												<button
													className={styles.pay}
													onClick={() => onPay(outside.id)}
												>
													Оплатить
												</button>
											)}
										</div>
									</div>
								</Container>
							</Portal>
						)}
					</>
				) : (
					<NotFound />
				)}
			</Container>
		</section>
	)
}

export default AccountPayment
