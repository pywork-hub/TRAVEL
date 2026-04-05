'use client'

import { INTERNAL_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Features from '@/components/elements/features/Features'
import Loader from '@/components/elements/loader/Loader'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import XIcon from '@/components/icons/other/XIcon'
import Room from '@/components/parts/room/Room'
import Auth from '@/components/templates/auth/Auth'
import LeaveRequestForm from '@/components/templates/form/leave-request/LeaveRequestForm'
import Portal from '@/components/templates/portal/Portal'
import { useRooms } from '@/hooks/api/directus/room/useRooms.hook'
import { useLeaveRequest } from '@/hooks/api/server/request/useLeaveRequest.hook'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'
import { mathRoomDates } from '@/utils/helpers/math/room-date/math-room-dates.util'
import { mathRoomPricesSum } from '@/utils/helpers/math/room-prices-sum/math-room-prices-sum.util'
import type { FC } from 'react'
import PropertyCatalogOwner from './owner/PropertyCatalogOwner'
import styles from './PropertyCatalog.module.scss'
import PropertyCatalogReport from './report/PropertyCatalogReport'

const PropertyCatalog: FC<ICurrentProperty> = ({ className, property }) => {
	const {
		year,
		month,
		dates,
		setDates,
		isAuthenticated,
		authForm,
		picker,
		getMore,
		rooms,
		isLoading,
	} = useRooms({
		property,
	})

	const { roomState, setRoomState, state, form } = useLeaveRequest({
		dates,
		setDates,
	})

	return (
		<section id={INTERNAL_ROUTE.CURRENT_PROPERTY.ROOMS} className={className}>
			<Container className={styles.wrapper}>
				<div className={styles.catalog}>
					<ul className={styles.rooms}>
						{rooms.map((room, index) => {
							const { min, max, missing } = mathRoomDates(room.prices)

							return (
								<Room
									key={index}
									className={styles.room}
									room={room}
									isAuthenticated={isAuthenticated}
									price={mathRoomPricesSum(dates, year, month, room.prices)}
									authToggle={authForm.auth.toggle}
									featuresToggle={() =>
										setRoomState({
											isShow: true,
											room,
										})
									}
									requestToggle={() => {
										if (state.isShow) {
											form.reset()
										} else {
											setRoomState({
												isShow: false,
												room,
											})
										}
										state.toggle()
									}}
									date={{
										picker: {
											dates,
											setDates,
											start: {
												year: min.year,
												month: min.month,
											},
											end: {
												year: max.year,
												month: max.month,
											},
											excludes: missing,
										},
										...picker,
									}}
								/>
							)
						})}
					</ul>
					{roomState?.isShow &&
						roomState.room?.features &&
						roomState.room.features.length > 0 && (
							<Portal>
								<Container className={styles.overlay} size="full">
									<div className={styles.features}>
										<button
											className={styles.close}
											onClick={() =>
												setRoomState({
													isShow: false,
													room: null,
												})
											}
										>
											<XIcon />
										</button>
										<Features
											featureKey="room_features_item_id"
											features={roomState.room.features}
										/>
									</div>
								</Container>
							</Portal>
						)}
					{property.rooms_func.count > rooms.length &&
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
					{!isAuthenticated
						? authForm.isShow && <Auth {...authForm.auth} />
						: state.isShow && (
								<LeaveRequestForm
									state={state}
									form={form}
									options={Array.from({
										length: roomState?.room?.guests_count || 0,
									}).map((_, index) => {
										const count = index + 1

										return {
											label: `Количество гостей: ${count}`,
											value: count,
										}
									})}
								/>
						  )}
				</div>
				<div className={styles.sidebar}>
					<PropertyCatalogOwner property={property} />
					<iframe
						className={styles.map}
						width="100%"
						height="350"
						src={`https://yandex.ru/map-widget/v1/?ll=${property.location.lng},${property.location.lat}&z=16&pt=${property.location.lng},${property.location.lat}&lang=ru_RU`}
						allowFullScreen
					/>
					<PropertyCatalogReport property={property} />
				</div>
			</Container>
		</section>
	)
}

export default PropertyCatalog
