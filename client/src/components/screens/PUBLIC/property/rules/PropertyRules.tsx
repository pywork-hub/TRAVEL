import { INTERNAL_ROUTE } from '@/base/route/route.base'
import Container from '@/components/common/container/Container'
import CalendarXIcon from '@/components/icons/other/CalendarXIcon'
import CigaretteIcon from '@/components/icons/other/CigaretteIcon'
import ClockFadingIcon from '@/components/icons/other/ClockFadingIcon'
import CoinsIcon from '@/components/icons/other/CoinsIcon'
import UserPlusIcon from '@/components/icons/other/UserPlusIcon'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'
import type { FC } from 'react'
import styles from './PropertyRules.module.scss'

const PropertyRules: FC<ICurrentProperty> = ({ className, property }) => {
	return (
		<section id={INTERNAL_ROUTE.CURRENT_PROPERTY.RULES} className={className}>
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
										{` ${property.arrival_func.hour}:${
											property.arrival_func.minute
										}${property.arrival_func.minute === 0 ? '0' : ''}`}
									</span>
								</li>
								<li className={styles.rule}>
									<ClockFadingIcon />
									<span>
										Выезд: до
										{` ${property.departure_func.hour}:${
											property.departure_func.minute
										}${property.departure_func.minute === 0 ? '0' : ''}`}
									</span>
								</li>
								<li className={styles.rule}>
									<UserPlusIcon />
									<span>Размещение детей: {property.accept_children}</span>
								</li>
								<li className={styles.rule}>
									<CigaretteIcon />
									<span>Курение: {property.accept_smoking}</span>
								</li>
							</ul>
						</li>
						<li className={styles.col}>
							<h4 className={styles.label}>Правила бронирования</h4>
							<ul className={styles.rules}>
								<li className={styles.rule}>
									<CoinsIcon />
									<span>Предоплата: {property.prepayment || 'Нет'}</span>
								</li>
								<li className={styles.rule}>
									<CalendarXIcon />
									<span>
										Условия отмены брони:{' '}
										{property.cancellation_policy || 'Уточнить'}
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

export default PropertyRules
