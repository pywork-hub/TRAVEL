import Image from '@/components/common/image/Image'
import DatePicker from '@/components/elements/form/date-picker/DatePicker'
import ArrowRightIcon from '@/components/icons/other/ArrowRightIcon'
import CalendarCheckIcon from '@/components/icons/other/CalendarCheckIcon'
import ImageIcon from '@/components/icons/other/ImageIcon'
import PaperIcon from '@/components/icons/other/PaperIcon'
import UserIcon from '@/components/icons/other/UserIcon'
import WalletIcon from '@/components/icons/other/WalletIcon'
import type { IRoom } from '@/shared/interfaces/components/parts/room/room.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import { formatPrice } from '@/utils/formats/price/format-price.util'
import type { FC } from 'react'
import styles from './Room.module.scss'

const Room: FC<IRoom> = ({
	className,
	date,
	room,
	price,
	requestToggle,
	featuresToggle,
}) => {
	return (
		<li className={formatClassName([styles.room, className])}>
			<div className={styles.thumbnail}>
				<div className={styles.media}>
					<Image
						{...formatFile(room.files[0].directus_files_id, {
							width: 1000,
							height: 1000,
						})}
						decoding="async"
						loading="lazy"
					/>
				</div>
				{room.files_func.count > 1 && (
					<div className={styles.images}>
						{room.files.slice(1).map((file, index) => (
							<div key={index} className={styles.image}>
								<Image
									{...formatFile(file.directus_files_id, {
										width: 500,
										height: 500,
									})}
									decoding="async"
									loading="lazy"
								/>
								{index === 2 && room.files_func.count > room.files.length && (
									<div className={styles.badge}>
										<ImageIcon />
										<span>{room.files_func.count} фото</span>
									</div>
								)}
							</div>
						))}
					</div>
				)}
			</div>
			<div className={styles.box}>
				<div className={styles.details}>
					<h3 className={styles.name}>{room.name}</h3>
					<div className={styles.guests}>
						<UserIcon />
						<p>x{room.guests_count} количество гостей</p>
					</div>
					<ul className={styles.terms}>
						<li className={styles.term}>{room.rooms_count} комната</li>
						<li className={styles.term}>{room.beds.length} места</li>
						<li className={styles.term}>{room.extra_beds_count} доп. место</li>
						<li className={styles.term}>{room.area} м²</li>
					</ul>
					<div className={styles.beds}>
						<span>Кровати:</span>
						<p className={styles.types}>
							{room.beds
								.map((bed) => `"${bed.bed.name}: ${bed.count} шт."`)
								.join(', ')}
						</p>
					</div>
					<ul className={styles.features}>
						{room.features
							.slice(0, 6)
							.map(({ room_features_item_id }, index) => (
								<li key={index} className={styles.feature}>
									<div
										className={styles.icon}
										dangerouslySetInnerHTML={{
											__html: room_features_item_id.icon,
										}}
									/>
									<span>{room_features_item_id.name}</span>
								</li>
							))}
					</ul>
					{room.features.length > 6 && (
						<button className={styles.more} onClick={featuresToggle}>
							<span>Подробное описание</span>
							<ArrowRightIcon />
						</button>
					)}
				</div>
				<div className={styles.foot}>
					<div className={styles.price}>
						<WalletIcon />
						<span className={styles.label}>От</span>
						<span className={styles.amount}>{formatPrice(price)}</span>
						<span>•</span>
						<span className={styles.day}>сутки</span>
					</div>
					<div className={styles.buttons}>
						{date.picker.dates.length === 0 ? (
							<button
								ref={date.buttonRef}
								className={styles.button}
								onClick={() => date.toggle(room.id)}
							>
								Посмотреть цены
							</button>
						) : (
							<>
								<button
									ref={date.buttonRef}
									className={styles.button}
									onClick={() => date.toggle(room.id)}
								>
									<CalendarCheckIcon />
									<span>Изменить дату</span>
								</button>
								<button
									ref={date.buttonRef}
									className={styles.button}
									onClick={requestToggle}
								>
									<PaperIcon />
									<span>Оставить заявку</span>
								</button>
							</>
						)}
					</div>
					{date.isShow && date.id === room.id && (
						<DatePicker
							ref={date.ref}
							className={styles.date}
							toggle={() => date.toggle(room.id)}
							{...date.picker}
						/>
					)}
				</div>
			</div>
		</li>
	)
}

export default Room
