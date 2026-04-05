import UserIcon from '@/components/icons/other/UserIcon'
import Auth from '@/components/templates/auth/Auth'
import { useAuth } from '@/hooks/components/templates/auth/useAuth.hook'
import type { FC } from 'react'
import styles from '../Header.module.scss'

const HeaderAuth: FC = () => {
	const { isShow, auth } = useAuth({ initialType: 'login' })

	return (
		<>
			<button className={styles.auth} onClick={auth.toggle}>
				<UserIcon />
				<span>Войти</span>
			</button>
			{isShow && <Auth {...auth} />}
		</>
	)
}

export default HeaderAuth
