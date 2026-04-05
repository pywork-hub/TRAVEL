'use client'

import { GUESTS_COUNT } from '@/base/common/common.base'
import DatePicker from '@/components/elements/form/date-picker/DatePicker'
import Field from '@/components/elements/form/field/Field'
import Select from '@/components/elements/form/select/Select'
import Loader from '@/components/elements/loader/Loader'
import CalendarCheckIcon from '@/components/icons/other/CalendarCheckIcon'
import MapPinIcon from '@/components/icons/other/MapPinIcon'
import SearchIcon from '@/components/icons/other/SearchIcon'
import UserIcon from '@/components/icons/other/UserIcon'
import { useQueryForm } from '@/hooks/components/templates/form/query/useQueryForm.hook'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import type { IQueryForm } from '@/shared/interfaces/components/templates/form/form.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './QueryForm.module.scss'

const QueryForm: FC<IQueryForm> = ({ variant = 'bar' }) => {
	const {
		start,
		end,
		dates,
		setDates,
		directions,
		isLoading,
		query,
		onChange,
		getDirections,
		isQueryShow,
	} = useQueryForm()

	const { ref, buttonRef, isShow, toggle } = useOutside<HTMLDivElement>()

	return (
		<form className={formatClassName([styles.form, styles[variant]])}>
			<ul className={styles.cols}>
				<li className={styles.col}>
					<Field
						className={styles.field}
						inputClassName={styles.input}
						placeholder="Искать направление"
						value={query.searchTerm}
						icon={SearchIcon}
						onChange={({ target }) =>
							onChange([
								{
									field: 'searchTerm',
									value: target.value,
								},
							])
						}
						onClick={() => getDirections()}
					/>
					{isQueryShow && (
						<div className={styles.search}>
							{isLoading ? (
								<div className={styles.box}>
									<Loader className={styles.loader} />
								</div>
							) : directions.length > 0 ? (
								<>
									<p className={styles.label}>Популярные направления</p>
									<ul className={styles.directions}>
										{directions.map((direction, index) => (
											<li key={index} className={styles.direction}>
												<button
													type="button"
													className={styles.button}
													onClick={() =>
														onChange([
															{
																field: 'searchTerm',
																value: direction.short_heading,
															},
															{ field: 'direction', value: direction },
														])
													}
												>
													<MapPinIcon />
													<span>{direction.short_heading}</span>
												</button>
											</li>
										))}
									</ul>
								</>
							) : (
								<div className={styles.box}>
									<p className={styles.empty}>Ничего не найдено</p>
								</div>
							)}
						</div>
					)}
				</li>
				<li className={styles.col}>
					<button
						type="button"
						ref={buttonRef}
						className={styles.field}
						onClick={toggle}
					>
						<CalendarCheckIcon />
						<span>
							{dates?.[0]
								? dates?.[1]
									? `${dates[0].day}.${dates[0].month} / ${dates[1].day}.${dates[1].month}`
									: `Заезд: ${dates[0].day}.${dates[0].month}`
								: 'Заезд / Выезд'}
						</span>
					</button>
				</li>
				<li className={styles.col}>
					<Select
						className={styles.select}
						toggleClassName={styles.toggle}
						listClassName={styles.list}
						itemClassName={styles.item}
						buttonClassName={styles.button}
						options={GUESTS_COUNT}
						icon={UserIcon}
						placeholder="Количество гостей"
						value={query.guests_count}
						onChange={(count) =>
							onChange([{ field: 'guests_count', value: count }])
						}
					/>
				</li>
				{isShow && (
					<DatePicker
						className={styles.date}
						ref={ref}
						start={start}
						end={end}
						dates={dates}
						setDates={setDates}
						toggle={toggle}
					/>
				)}
			</ul>
			<button className={styles.submit}>
				<SearchIcon />
				<span>Искать</span>
			</button>
		</form>
	)
}

export default QueryForm
