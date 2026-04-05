'use client'

import { DATE_BASE } from '@/base/common/common.base'
import ChevronLeftIcon from '@/components/icons/other/ChevronLeftIcon'
import ChevronRightIcon from '@/components/icons/other/ChevronRightIcon'
import type { IDatePicker } from '@/shared/interfaces/components/elements/form/date-picker/date-picker.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import { useDatePicker } from '../../../../hooks/components/elements/form/date-picker/useDatePicker.hook'
import styles from './DatePicker.module.scss'

const DatePicker: FC<IDatePicker> = ({ className, ref, toggle, ...hook }) => {
	const {
		hoverDate,
		getNightsFromStart,
		visibleItems,
		onPrev,
		onNext,
		onDayClick,
		onDayHover,
		selectedDates,
	} = useDatePicker(hook)

	return (
		<div ref={ref} className={formatClassName([styles.picker, className])}>
			<ul className={styles.months}>
				{visibleItems.filter(Boolean).map((item, index) => (
					<li key={index} className={styles.month}>
						<div className={styles.head}>
							{index === 1 && <div className={styles.cube} />}
							{visibleItems.length > 1 && (
								<button
									type="button"
									className={formatClassName([
										styles.prev,
										index !== 0 && styles.foreign,
									])}
									onClick={onPrev}
								>
									<ChevronLeftIcon />
								</button>
							)}
							<div className={styles.heading}>
								{DATE_BASE.MONTHS.UPPERCASE[item?.month - 1]} {item?.year}
							</div>
							{visibleItems.length > 1 && (
								<button
									type="button"
									className={formatClassName([
										styles.next,
										index !== 1 && styles.foreign,
									])}
									onClick={onNext}
								>
									<ChevronRightIcon />
								</button>
							)}
						</div>

						<ul className={styles.weekdays}>
							{DATE_BASE.DAYS.SHORT.map((day) => (
								<li key={day} className={styles.weekday}>
									{day}
								</li>
							))}
						</ul>

						<div className={styles.weeks}>
							{item.weeks.map((week, index) => (
								<ul key={index} className={styles.week}>
									{week.map((date, idx) =>
										!date ? (
											<li key={`e-${idx}`} className={styles.empty} />
										) : (
											<li
												key={idx}
												className={formatClassName([
													styles.day,
													date.isChecked && styles.selected,
													date.isBetween && styles.range,
													date.isDisabled && styles.past,
												])}
												onClick={() =>
													!date.isDisabled && onDayClick(date.date)
												}
												onMouseEnter={() =>
													!date.isDisabled && onDayHover(date.date)
												}
												onMouseLeave={() => onDayHover(null)}
											>
												<span>{date.day}</span>
												{(hoverDate || (!hoverDate && date.isEnd)) &&
													selectedDates.length >= 1 && (
														<div
															className={formatClassName([
																styles.nights,
																!hoverDate && date.isEnd && styles.active,
															])}
														>
															{getNightsFromStart({
																year: item.year,
																month: item.month,
																day: +date.day,
															})}
														</div>
													)}
											</li>
										)
									)}
								</ul>
							))}
						</div>
					</li>
				))}
			</ul>
			<button
				type="button"
				className={styles.confirm}
				onClick={() => {
					hook.setDates(selectedDates)
					toggle()
				}}
			>
				Выбрать
			</button>
		</div>
	)
}

export default DatePicker
