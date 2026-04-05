import { INTERNAL_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import CalendarXIcon from '@/components/icons/other/CalendarXIcon'
import CigaretteIcon from '@/components/icons/other/CigaretteIcon'
import ClockFadingIcon from '@/components/icons/other/ClockFadingIcon'
import CoinsIcon from '@/components/icons/other/CoinsIcon'
import UserPlusIcon from '@/components/icons/other/UserPlusIcon'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import type { FC } from 'react'
import styles from './HomeRules.module.scss'

const HomeRules: FC<IHomePage> = ({ className, page }) => {
	return (
		<section id={INTERNAL_ROUTE.RULES} className={className}>
			<Container className={styles.wrapper}>
				<div className={styles.box}>
					<h3 className={styles.heading}>Важная информация</h3>
					<ul className={styles.cols}>
						<li className={styles.col}>
							<h4 className={styles.label}>Правила проживания</h4>
							<ul className={styles.rules}>
								<li className={styles.rule}>
									<ClockFadingIcon />
									<span>
										Заезд: после
										{` ${page.arrival_func.hour}:${page.arrival_func.minute}${
											page.arrival_func.minute === 0 ? '0' : ''
										}`}
									</span>
								</li>
								<li className={styles.rule}>
									<ClockFadingIcon />
									<span>
										Выезд: до
										{` ${page.departure_func.hour}:${
											page.departure_func.minute
										}${page.departure_func.minute === 0 ? '0' : ''}`}
									</span>
								</li>
								<li className={styles.rule}>
									<UserPlusIcon />
									<span>Размещение детей: {page.accept_children}</span>
								</li>
								<li className={styles.rule}>
									<CigaretteIcon />
									<span>Курение: {page.accept_smoking}</span>
								</li>
							</ul>
						</li>
						<li className={styles.col}>
							<h4 className={styles.label}>Правила бронирования</h4>
							<ul className={styles.rules}>
								<li className={styles.rule}>
									<CoinsIcon />
									<span>Предоплата: {page.prepayment || 'Нет'}</span>
								</li>
								<li className={styles.rule}>
									<CalendarXIcon />
									<span>
										Условия отмены брони:{' '}
										{page.cancellation_policy || 'Уточнить'}
									</span>
								</li>
							</ul>
						</li>
					</ul>
				</div>
			</Container>
		</section>
	)
}

export default HomeRules
