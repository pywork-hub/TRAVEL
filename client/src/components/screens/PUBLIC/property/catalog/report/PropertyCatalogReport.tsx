'use client'

import Auth from '@/components/templates/auth/Auth'
import LeaveComplaintForm from '@/components/templates/form/leave-complaint/LeaveComplaintForm'
import { useLeaveComplaint } from '@/hooks/api/server/user/useLeaveComplaint.hook'
import { useAuth } from '@/hooks/components/templates/auth/useAuth.hook'
import type { ICurrentProperty } from '@/shared/interfaces/api/directus/property/property.interface'
import { useUserStore } from '@/store/user/user.store'
import type { FC } from 'react'
import styles from './PropertyCatalogReport.module.scss'

const PropertyCatalogReport: FC<ICurrentProperty> = ({ property }) => {
	const { user } = useUserStore()

	const { isShow, auth } = useAuth({ initialType: 'login' })

	const { state, form } = useLeaveComplaint()

	return (
		<>
			<div className={styles.report}>
				<h5 className={styles.label}>Пожаловаться на объявление</h5>
				<p className={styles.description}>Мы свяжемся с владельцем!</p>
				<button
					className={styles.button}
					onClick={user ? state.toggle : auth.toggle}
				>
					Написать нам
				</button>
			</div>
			{!user
				? isShow && <Auth {...auth} />
				: state.isShow && <LeaveComplaintForm state={state} form={form} />}
		</>
	)
}

export default PropertyCatalogReport
