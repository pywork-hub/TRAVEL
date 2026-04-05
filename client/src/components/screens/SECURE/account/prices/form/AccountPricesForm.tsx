'use client'

import type { UpdatePriceInput } from '@/__generated__/server/output'
import { DATE_BASE } from '@/base/common/common.base'
import { ACCOUNT_EDIT_PRICES_BASE } from '@/base/content/account/account-prices.base'
import Field from '@/components/elements/form/field/Field'
import Loader from '@/components/elements/loader/Loader'
import Scrollbar from '@/components/elements/scrollbar/Scrollbar'
import type { IAccountPricesForm } from '@/shared/interfaces/components/screens/account/account.interface'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import { type FC } from 'react'
import { Controller, useForm } from 'react-hook-form'
import styles from '../AccountPrices.module.scss'

const AccountPricesForm: FC<IAccountPricesForm> = ({
	isChanged,
	groups,
	onSubmit,
	isLoading,
	setIsChanged,
}) => {
	const { register, control, handleSubmit } = useForm<UpdatePriceInput[]>({
		mode: 'onSubmit',
	})

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<Scrollbar
				className={styles.scrollbar}
				trackClassName={styles.track}
				thumbClassName={styles.thumb}
				direction="horizontal"
			>
				<div className={styles.table}>
					<div className={styles.thead}>
						<div className={styles.row}>
							<div className={styles.col}>Категории номеров</div>

							{groups[0]?.prices.map(({ month, year }) => {
								const lastDay = new Date(year, month, 0).getDate()

								return (
									<div key={`${year}-${month}`} className={styles.col}>
										01 {DATE_BASE.MONTHS.UPPERCASE[month - 1]}
										<br />
										{lastDay} {DATE_BASE.MONTHS.UPPERCASE[month - 1]}
									</div>
								)
							})}
						</div>
					</div>
					<div className={styles.tbody}>
						{groups.map((roomGroup, roomIndex) => (
							<div key={roomGroup.room} className={styles.row}>
								<div className={styles.col}>
									<p className={styles.name}>Номер #{roomGroup.room}</p>
									<p className={styles.label}>Цена за номер в сутки (₽)</p>
								</div>

								{roomGroup.prices.map((price, monthIndex) => {
									const index = roomIndex * 100 + monthIndex

									return (
										<div
											key={`${roomGroup.room}-${price.year}-${price.month}`}
											className={styles.col}
										>
											<input
												type="hidden"
												{...register(`${index}.room`)}
												value={price.room}
											/>
											<input
												type="hidden"
												{...register(`${index}.month`)}
												value={price.month}
											/>
											<input
												type="hidden"
												{...register(`${index}.year`)}
												value={price.year}
											/>
											<Controller
												defaultValue={price.price}
												name={`${index}.price`}
												control={control}
												render={({
													field: { value, onChange },
													fieldState: { error },
												}) => (
													<Field
														className={styles.field}
														inputClassName={styles.input}
														value={value}
														onChange={(e) => {
															setIsChanged(true)
															onChange(e)
														}}
														error={error}
													/>
												)}
												rules={FORM_VALIDATIONS.DIGITS({
													required:
														ACCOUNT_EDIT_PRICES_BASE.VALIDATIONS.REQUIRED,
													message: ACCOUNT_EDIT_PRICES_BASE.VALIDATIONS.REGEX,
												})}
											/>
										</div>
									)
								})}
							</div>
						))}
					</div>
				</div>
			</Scrollbar>

			{isChanged &&
				(isLoading ? (
					<div className={styles.save}>
						<Loader className={styles.loader} />
					</div>
				) : (
					<button className={styles.save}>Сохранить изменения</button>
				))}
		</form>
	)
}

export default AccountPricesForm
