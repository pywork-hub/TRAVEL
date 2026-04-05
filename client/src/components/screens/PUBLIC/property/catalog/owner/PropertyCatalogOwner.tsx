import { BRAND_NAME } from '@/base/global/global.base'
import Image from '@/components/common/image/Image'
import CalendarCheckIcon from '@/components/icons/other/CalendarCheckIcon'
import GlobeIcon from '@/components/icons/other/GlobeIcon'
import { usePropertyCatalogOwner } from '@/hooks/components/screens/property/catalog/owner/usePropertyCatalogOwner.hook'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'
import { formatFile } from '@/utils/formats/file/format-file.util'
import Link from 'next/link'
import { createElement, type FC } from 'react'
import styles from './PropertyCatalogOwner.module.scss'

const PropertyCatalogOwner: FC<ICurrentProperty> = ({ property }) => {
	const { groupedByValue } = usePropertyCatalogOwner({ property, styles })

	return (
		<div className={styles.owner}>
			<div className={styles.box}>
				<div className={styles.avatar}>
					<Image
						{...formatFile(property.owner.avatar, { width: 300, height: 300 })}
						decoding="async"
						loading="lazy"
					/>
				</div>
				<div className={styles.info}>
					<h5 className={styles.name}>{property.owner.first_name}</h5>
					<div className={styles.date}>
						<CalendarCheckIcon />
						<p>Принимает гостей с {property.owner.created_at_func.year} года</p>
					</div>
				</div>
			</div>

			<div className={styles.note}>
				Не хотите переплачивать?
				<br />
				Скажите, что звоните с {BRAND_NAME}
			</div>

			<ul className={styles.contacts}>
				{Object.entries(groupedByValue).map(([value, items]) => (
					<li key={value} className={styles.contact}>
						{items.length > 1 ? (
							<>
								<div className={styles.icons}>
									{items.map((item) =>
										item.href ? (
											<Link
												key={item.type}
												href={item.href}
												className={item.className}
											>
												{createElement(item.icon)}
											</Link>
										) : (
											<div key={item.type} className={item.className}>
												{createElement(item.icon)}
											</div>
										)
									)}
								</div>
								<span className={styles.method}>{value}</span>
							</>
						) : (
							items.map((item) =>
								item.href ? (
									<Link
										key={item.type}
										href={item.href}
										className={item.className}
									>
										{createElement(item.icon)}
										<span className={styles.method}>{value}</span>
									</Link>
								) : (
									<div key={item.type} className={item.className}>
										{createElement(item.icon)}
										<span className={styles.method}>{value}</span>
									</div>
								)
							)
						)}
					</li>
				))}

				{property.owner.website && (
					<li className={styles.contact}>
						<Link
							className={styles.website}
							href={property.owner.website}
							target="_blank"
						>
							<GlobeIcon />
							<span>{property.owner.website}</span>
						</Link>
					</li>
				)}
			</ul>
		</div>
	)
}

export default PropertyCatalogOwner
