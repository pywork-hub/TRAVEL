import { ACCOUNT_MENU_BASE } from '@/base/content/account/account.base'
import Image from '@/components/common/image/Image'
import Logout from '@/components/elements/logout/Logout'
import LogoutIcon from '@/components/icons/other/LogoutIcon'
import PencilIcon from '@/components/icons/other/PencilIcon'
import { useEditProfile } from '@/hooks/api/server/user/useEditProfile.hook'
import type { IAccountSidebar } from '@/shared/interfaces/components/templates/account-sidebar/account-sidebar.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import Link from 'next/link'
import type { FC } from 'react'
import EditProfileForm from '../form/edit-profile/EditProfileForm'
import styles from './AccountSidebar.module.scss'

const AccountSidebar: FC<IAccountSidebar> = ({ user, path }) => {
	const { getUser, isUserQueried, outside, form } = useEditProfile()

	return (
		<>
			<div className={styles.sidebar}>
				<div className={styles.aside}>
					<div className={styles.avatar}>
						<Image
							{...formatFile(user.avatar, {
								width: 300,
								height: 300,
							})}
							decoding="async"
							loading="lazy"
						/>
					</div>
					<ul className={styles.list}>
						{ACCOUNT_MENU_BASE.map((item, index) => (
							<li key={index} className={styles.item}>
								{item.href === path ? (
									<div
										className={formatClassName([styles.link, styles.current])}
									>
										<item.icon />
										<span>{item.label}</span>
									</div>
								) : (
									<Link className={styles.link} href={item.href}>
										<item.icon />
										<span>{item.label}</span>
									</Link>
								)}
							</li>
						))}
					</ul>
					<button
						type="button"
						ref={outside.buttonRef}
						className={styles.edit}
						onClick={() => {
							getUser()
							outside.toggle()
						}}
					>
						<PencilIcon />
						<span>Редактировать</span>
					</button>
				</div>
				<Logout className={styles.logout} loaderClassName={styles.loader}>
					<LogoutIcon />
					<span>Выйти</span>
				</Logout>
			</div>
			{outside.isShow && isUserQueried && form.oldAvatarPath && (
				<EditProfileForm state={outside} form={form} />
			)}
		</>
	)
}

export default AccountSidebar
