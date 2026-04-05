'use client'

import Container from '@/components/common/container/Container'
import CircleChevronDownIcon from '@/components/icons/other/CircleChevronDownIcon'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import { useState, type FC } from 'react'
import styles from './HomePrices.module.scss'

const getMonthPeriod = (year: number, month: number) => {
	const start = new Date(year, month - 1, 1)
	const end = new Date(year, month, 0)

	const format = (d: Date) =>
		d.toLocaleDateString('ru-RU', {
			day: '2-digit',
			month: '2-digit',
		})

	return {
		from: format(start),
		to: format(end),
	}
}

const PropertyPrices: FC<IHomePage> = ({ className, page }) => {
	const [openedYear, setOpenedYear] = useState<number | null>(null)

	const roomsByYear = page.allRooms.reduce<
		Record<number, { roomName: string; prices: any[] }[]>
	>((acc, room) => {
		room.prices.forEach((price) => {
			if (!acc[price.year]) acc[price.year] = []

			let yearRoom = acc[price.year].find((r) => r.roomName === room.name)

			if (!yearRoom) {
				yearRoom = {
					roomName: room.name,
					prices: [],
				}
				acc[price.year].push(yearRoom)
			}

			yearRoom.prices.push(price)
		})

		return acc
	}, {})

	return (
		<>
			{Object.entries(roomsByYear).map(([year, rooms]) => {
				const months = Array.from(
					new Set(
						rooms.flatMap((room) => room.prices.map((price) => price.month))
					)
				).sort((a, b) => a - b)

				return (
					<section key={year} className={className}>
						<Container className={styles.wrapper}>
							<div
								className={formatClassName([
									styles.box,
									openedYear === Number(year) && styles.opened,
								])}
							>
								<button
									className={styles.toggle}
									onClick={() =>
										setOpenedYear(
											openedYear === Number(year) ? null : Number(year)
										)
									}
								>
									<span className={styles.heading}>Цены на {year} год</span>
									<CircleChevronDownIcon />
								</button>

								{openedYear === Number(year) && (
									<div className={styles.prices}>
										<div className={styles.slider}>
											<div className={styles.content}>
												<table className={styles.table}>
													<thead>
														<tr>
															<th className={styles.th}></th>
															{months.map((month) => {
																const { from, to } = getMonthPeriod(
																	Number(year),
																	month
																)

																return (
																	<th className={styles.th} key={month}>
																		{`${from} - ${to}`}
																	</th>
																)
															})}
														</tr>
													</thead>

													<tbody>
														{rooms.map((room) => (
															<tr key={room.roomName}>
																<td className={styles.td}>
																	{room.roomName.replace(/"/g, '')}
																</td>

																{months.map((month) => {
																	const price = room.prices.find(
																		(p) => p.month === month
																	)?.price

																	return (
																		<td key={month} className={styles.td}>
																			{price !== null || price !== undefined
																				? formatPrice(price)
																				: '—'}
																		</td>
																	)
																})}
															</tr>
														))}
													</tbody>
												</table>
											</div>
										</div>
									</div>
								)}
							</div>
						</Container>
					</section>
				)
			})}
		</>
	)
}

export default PropertyPrices
