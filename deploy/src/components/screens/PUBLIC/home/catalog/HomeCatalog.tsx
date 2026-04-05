'use client'

import { INTERNAL_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import Features from '@/components/elements/features/Features'
import Loader from '@/components/elements/loader/Loader'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import XIcon from '@/components/icons/other/XIcon'
import Room from '@/components/parts/room/Room'
import LeaveRequestForm from '@/components/templates/form/leave-request/LeaveRequestForm'
import Portal from '@/components/templates/portal/Portal'
import { useRooms } from '@/hooks/api/directus/room/useRooms.hook'
import { useLeaveRequest } from '@/hooks/api/server/request/useLeaveRequest.hook'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import { mathRoomDates } from '@/utils/helpers/math/room-date/math-room-dates.util'
import { mathRoomPricesSum } from '@/utils/helpers/math/room-prices-sum/math-room-prices-sum.util'
import type { FC } from 'react'
import styles from './HomeCatalog.module.scss'

const HomeCatalog: FC<IHomePage> = ({ page, subdomain, className }) => {
	const { year, month, dates, setDates, picker, getMore, rooms, isLoading } =
		useRooms({
			page,
		})

	const { roomState, setRoomState, state, form } = useLeaveRequest({
		subdomain: subdomain!,
		dates,
		setDates,
	})

	return (
		<section id={INTERNAL_ROUTE.ROOMS} className={className}>
			<Container className={styles.wrapper}>
				<ul className={styles.rooms}>
					{rooms.map((room, index) => {
						const { min, max, missing } = mathRoomDates(room.prices)

						return (
							<Room
								key={index}
								className={styles.room}
								room={room}
								price={mathRoomPricesSum(dates, year, month, room.prices)}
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
				{page.rooms_func.count > rooms.length &&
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
				{state.isShow && (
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
			</Container>
		</section>
	)
}

export default HomeCatalog
