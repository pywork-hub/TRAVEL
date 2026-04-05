import FromTo from '@/components/elements/form/from-to/FromTo'
import Radio from '@/components/elements/form/radio/Radio'
import Slider from '@/components/elements/form/slider/Slider'
import CircleChevronDownIcon from '@/components/icons/other/CircleChevronDownIcon'
import CircleChevronUpIcon from '@/components/icons/other/CircleChevronUpIcon'
import SettingsIcon from '@/components/icons/other/SettingsIcon'
import XIcon from '@/components/icons/other/XIcon'
import { useDirectionFilters } from '@/hooks/components/templates/filters/direction/useDirectionFilters.hook'
import type { IDirectionFilters } from '@/shared/interfaces/components/templates/filters/direction/direction.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { inRangeMath } from '@/utils/helpers/math/in-range/in-range-math.util'
import type { FC } from 'react'
import styles from './DirectionFilters.module.scss'

const DirectionFilters: FC<IDirectionFilters> = ({
	features,
	query,
	setQuery,
}) => {
	const { isShow, setIsShow, prices, isGroupOpened, toggleShow } =
		useDirectionFilters()

	return (
		<>
			<button
				className={formatClassName([styles.toggle, isShow && styles.close])}
				onClick={() => setIsShow((prev) => !prev)}
			>
				{isShow ? (
					<XIcon />
				) : (
					<>
						<SettingsIcon />
						<span>Открыть фильтры</span>
					</>
				)}
			</button>
			<div className={formatClassName([styles.sidebar, isShow && styles.show])}>
				<ul className={styles.groups}>
					<li className={styles.group}>
						<div className={styles.name}>Цена за номер, ₽ / ночь</div>
						<div className={styles.price}>
							<FromTo
								className={styles.field}
								min={{
									inputClassName: styles.input,
									placeholder: '0',
									value: query.price.min,
									onChange: ({ target }) =>
										setQuery((prev) => ({
											...prev,
											page: 0,
											price: {
												...prev.price,
												min: +target.value || null,
											},
										})),
								}}
								max={{
									inputClassName: styles.input,
									placeholder: '100 000',
									value: query.price.max,
									onChange: ({ target }) =>
										setQuery((prev) => ({
											...prev,
											page: 0,
											price: {
												...prev.price,
												max: +target.value || null,
											},
										})),
								}}
							/>
							<Slider
								className={styles.slider}
								step={250}
								min={{
									limit: 0,
									value: query.price.min,
									onChange: (e) =>
										setQuery((prev) => ({
											...prev,
											page: 0,
											price: {
												...prev.price,
												min: +e.target.value || null,
											},
										})),
								}}
								max={{
									limit: 100000,
									value: query.price.max,
									onChange: (e) =>
										setQuery((prev) => ({
											...prev,
											page: 0,
											price: {
												...prev.price,
												max: +e.target.value || null,
											},
										})),
								}}
							/>
							<ul className={styles.features}>
								{prices.map((feature, index) => {
									const isSelected = inRangeMath(
										query.price.min,
										query.price.max,
										feature.min,
										feature.max
									)

									return (
										<li key={index} className={styles.feature}>
											<Radio
												className={styles.button}
												radioClassName={styles.radio}
												label={feature.name}
												isSelected={isSelected}
												onClick={() =>
													setQuery((prev) => ({
														...prev,
														page: 0,
														price: {
															min: feature.min,
															max: feature.max,
														},
													}))
												}
											/>
										</li>
									)
								})}
							</ul>
						</div>
					</li>
					{features.map((group, index) => (
						<li key={index} className={styles.group}>
							<div className={styles.name}>{group.name}</div>
							<ul className={styles.features}>
								{(isGroupOpened(group.name)
									? group.items
									: group.items.slice(0, 3)
								).map((feature, index) => (
									<li key={index} className={styles.feature}>
										<Radio
											className={styles.button}
											radioClassName={styles.radio}
											isSelected={query.features.includes(feature.slug)}
											label={feature.name}
											onClick={() =>
												setQuery((prev) => ({
													...prev,
													page: 0,
													features: prev.features.includes(feature.slug)
														? prev.features.filter((id) => id !== feature.slug)
														: [...prev.features, feature.slug],
												}))
											}
										/>
									</li>
								))}
								{group.items.length > 3 && (
									<button
										type="button"
										className={styles.more}
										onClick={() => toggleShow(group.name)}
									>
										{isGroupOpened(group.name) ? (
											<>
												<span>Показать меньше</span>
												<CircleChevronUpIcon />
											</>
										) : (
											<>
												<span>Показать все</span>
												<CircleChevronDownIcon />
											</>
										)}
									</button>
								)}
							</ul>
						</li>
					))}
					<li className={styles.group}>
						<div className={styles.name}>Количество звезд</div>
						<ul className={styles.features}>
							{[3, 4, 5, 0].map((rating, index) => (
								<li key={index} className={styles.feature}>
									<Radio
										className={styles.button}
										radioClassName={styles.radio}
										isSelected={query.rating === rating}
										label={`${rating ? `${rating} звезды` : 'Без звезд'}`}
										onClick={() =>
											setQuery((prev) => ({
												...prev,
												page: 0,
												rating,
											}))
										}
									/>
								</li>
							))}
						</ul>
					</li>
				</ul>
				<button
					className={styles.reset}
					onClick={() =>
						setQuery({
							page: 0,
							rating: null,
							features: [],
							price: {
								min: null,
								max: null,
							},
						})
					}
				>
					Сбросить фильтры
				</button>
			</div>
		</>
	)
}

export default DirectionFilters
