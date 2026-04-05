'use client'

import { ACCOUNT_DASHBOARD_VIEWS_FILTERS_BASE } from '@/base/content/account/account-dashboard.base'
import DatePicker from '@/components/elements/form/date-picker/DatePicker'
import { Card, CardContent } from '@/components/elements/shadcn/card/Card'
import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from '@/components/elements/shadcn/chart/Chart'
import CircleChevronDownIcon from '@/components/icons/other/CircleChevronDownIcon'
import { useViews } from '@/hooks/api/directus/view/useViews.hook'
import type { IAccountDashboard } from '@/shared/interfaces/components/screens/account/account.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import styles from './AccountDashboardAnalytics.module.scss'

const chartConfig = {
	views: {
		label: 'Просмотры',
	},
	desktop: {
		label: 'Маркетплейс',
		color: '#5a80e5',
	},
	mobile: {
		label: 'Сайт',
		color: '#ca253a',
	},
} satisfies ChartConfig

const AccountDashboardAnalytics: FC<IAccountDashboard> = ({ dashboard }) => {
	const {
		startDate,
		endDate,
		start,
		end,
		filteredData,
		picker,
		dates,
		setDates,
		range,
		setRange,
		views,
	} = useViews(dashboard)

	return (
		<div className={styles.analytics}>
			<div className={styles.filters}>
				{ACCOUNT_DASHBOARD_VIEWS_FILTERS_BASE.map((filter, index) => (
					<button
						key={index}
						className={formatClassName([
							styles.filter,
							!startDate && range === filter.value && styles.current,
						])}
						onClick={() => setRange(filter.value)}
					>
						{filter.label}
					</button>
				))}
				<button
					ref={picker.buttonRef}
					className={formatClassName([
						styles.filter,
						styles.picker,
						startDate && styles.current,
					])}
					onClick={picker.toggle}
				>
					{startDate ? (
						<span>
							{`${startDate.day}.${startDate.month}.${startDate.year}`}
							{endDate && ` - ${endDate.day}.${endDate.month}.${endDate.year}`}
						</span>
					) : (
						<span>Выбрать</span>
					)}
					<CircleChevronDownIcon />
				</button>
				{picker.isShow && (
					<DatePicker
						ref={picker.ref}
						className={styles.date}
						toggle={picker.toggle}
						start={start}
						end={end}
						dates={dates}
						setDates={setDates}
					/>
				)}
			</div>
			<div className={styles.chart}>
				<div className={styles.head}>
					<h3 className={styles.heading}>Количество просмотров</h3>
					<span className={styles.views}>{views.length}</span>
				</div>
				<Card className={styles.card}>
					<CardContent className={styles.content}>
						<ChartContainer config={chartConfig} className={styles.container}>
							<AreaChart data={filteredData}>
								<defs>
									<linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
										<stop offset="0%" stopColor="#5A80E5" stopOpacity={0.35} />
										<stop offset="100%" stopColor="#5A80E5" stopOpacity={0} />
									</linearGradient>

									<linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
										<stop offset="0%" stopColor="#ca253a" stopOpacity={0.35} />
										<stop offset="100%" stopColor="#ca253a" stopOpacity={0} />
									</linearGradient>
								</defs>

								<CartesianGrid vertical={false} stroke="#eee" />

								<YAxis
									axisLine={false}
									tickLine={false}
									tickMargin={10}
									tickFormatter={(value) =>
										new Intl.NumberFormat('ru-RU').format(value)
									}
								/>

								<XAxis
									dataKey="date"
									axisLine={false}
									tickLine={false}
									tickMargin={10}
									minTickGap={30}
									tickFormatter={(value) => {
										return new Date(value).toLocaleDateString('ru-RU', {
											day: 'numeric',
											month: 'short',
										})
									}}
								/>

								<ChartTooltip
									cursor={{
										stroke: '#326BFF',
										strokeWidth: 1,
										strokeDasharray: '4 4',
									}}
									content={
										<ChartTooltipContent
											indicator="dot"
											labelFormatter={(value) =>
												new Date(value).toLocaleDateString('ru-RU', {
													day: 'numeric',
													month: 'short',
												})
											}
										/>
									}
								/>

								<Area
									dataKey="mobile"
									type="monotone"
									stroke="#ca253a"
									strokeWidth={1}
									fill="url(#fillMobile)"
									stackId="a"
								/>

								<Area
									dataKey="desktop"
									type="monotone"
									stroke="#5A80E5"
									strokeWidth={1}
									fill="url(#fillDesktop)"
									stackId="a"
								/>
							</AreaChart>
						</ChartContainer>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}

export default AccountDashboardAnalytics
