import { DATE_BASE } from '@/base/common/common.base'
import { ACCOUNT_REQUESTS_STATUS_BASE } from '@/base/content/account/account-requests.base'
import Image from '@/components/common/image/Image'
import Loader from '@/components/elements/loader/Loader'
import CalendarCheckIcon from '@/components/icons/other/CalendarCheckIcon'
import GlobeIcon from '@/components/icons/other/GlobeIcon'
import PhoneIcon from '@/components/icons/other/PhoneIcon'
import StoreIcon from '@/components/icons/other/StoreIcon'
import UserIcon from '@/components/icons/other/UserIcon'
import UsersIcon from '@/components/icons/other/UsersIcon'
import type { IRequest } from '@/shared/interfaces/components/parts/request/request.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatDate } from '@/utils/formats/date/format-date.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import type { FC } from 'react'
import styles from './Request.module.scss'

const Request: FC<IRequest> = ({
	className,
	request,
	excludedStatus,
	isLoading,
	onStatus,
}) => {
	return (
		<li className={formatClassName([styles.request, className])}>
			<div className={styles.details}>
				<div className={styles.box}>
					{request?.room && (
						<div className={styles.avatar}>
							<Image
								{...formatFile(request.room.files[0].directus_files_id, {
									width: 160,
									height: 160,
								})}
								decoding="async"
								loading="lazy"
							/>
						</div>
					)}
					<div className={styles.info}>
						<h4 className={styles.number}>Заявка #{request.id}</h4>
						{request?.website ? (
							<p className={formatClassName([styles.badge, styles.website])}>
								<GlobeIcon />
								<span>С сайта</span>
							</p>
						) : (
							<p className={formatClassName([styles.badge, styles.market])}>
								<StoreIcon />
								<span>С маркетплейса</span>
							</p>
						)}
						{request?.room ? (
							<>
								<p className={styles.property}>
									{`Объект: ${request.room?.property_id?.category?.name_singular} ${request.room?.property_id?.name}`}
								</p>
								<p className={styles.room}>{`Номер: ${request.room.name}`}</p>
							</>
						) : (
							<>
								<p className={styles.property}>Объект: Неизвестно</p>
								<p className={styles.room}>Номер: Неизвестно</p>
							</>
						)}
						<span className={styles.created}>
							{formatDate(request.created_at_func)}
						</span>
					</div>
				</div>
				<ul className={styles.terms}>
					<li className={styles.term}>
						<CalendarCheckIcon />
						<span>
							{!request.exit_date_func
								? `${request.entry_date_func.day} ${
										DATE_BASE.MONTHS.LOWERCASE[
											request.entry_date_func.month - 1
										]
								  }`
								: request.entry_date_func.month === request.exit_date_func.month
								? `${request.entry_date_func.day} - ${
										request.exit_date_func.day
								  } ${
										DATE_BASE.MONTHS.LOWERCASE[request.exit_date_func.month - 1]
								  }`
								: `${request.entry_date_func.day} ${
										DATE_BASE.MONTHS.LOWERCASE[
											request.entry_date_func.month - 1
										]
								  } - ${request.exit_date_func.day} ${
										DATE_BASE.MONTHS.LOWERCASE[request.exit_date_func.month - 1]
								  }`}
						</span>
					</li>
					<li className={styles.term}>
						<UsersIcon />
						<span>Количество гостей: {request.guests_count}</span>
					</li>
					<li className={styles.term}>
						<UserIcon />
						<span>
							{request?.user
								? `${request.user.first_name} ${request.user.last_name}`
								: request.name}
						</span>
					</li>
					<li className={styles.term}>
						<PhoneIcon />
						<span>{request?.user ? request.user.phone : request.phone}</span>
					</li>
				</ul>
			</div>
			{request.comment && <p className={styles.comment}>{request.comment}</p>}
			{onStatus && (
				<div className={styles.buttons}>
					{ACCOUNT_REQUESTS_STATUS_BASE.filter(
						({ value }) => value !== excludedStatus
					).map((button, index) =>
						isLoading ? (
							<div
								key={index}
								className={formatClassName([
									styles.button,
									styles[button.value],
								])}
							>
								<Loader className={styles.loader} />
							</div>
						) : (
							<button
								key={index}
								className={formatClassName([
									styles.button,
									styles[button.value],
								])}
								onClick={() => onStatus(request.id, button.value)}
							>
								{button.label}
							</button>
						)
					)}
				</div>
			)}
		</li>
	)
}

export default Request
