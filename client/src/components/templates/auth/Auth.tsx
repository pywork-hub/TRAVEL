import { AUTH_BASE } from '@/base/content/auth/auth.base'
import Container from '@/components/common/container/Container'
import KeyIcon from '@/components/icons/other/KeyIcon'
import UserPlusIcon from '@/components/icons/other/UserPlusIcon'
import XIcon from '@/components/icons/other/XIcon'
import type { IAuth } from '@/shared/interfaces/components/templates/auth/auth.interface'
import type { FC } from 'react'
import Portal from '../portal/Portal'
import styles from './Auth.module.scss'
import AuthLogin from './login/AuthLogin'
import AuthRegister from './register/AuthRegister'
import AuthReset from './reset/AuthReset'

const Auth: FC<IAuth> = ({ type, setType, ref, buttonRef, toggle }) => {
	const isRegister = type === 'register'
	const isLogin = type === 'login'

	return (
		<Portal>
			<Container className={styles.overlay} size="full">
				<div ref={ref} className={styles.auth}>
					<button ref={buttonRef} className={styles.close} onClick={toggle}>
						<XIcon />
					</button>
					<div className={styles.box}>
						<h4 className={styles.heading}>{AUTH_BASE.HEADING[type]}</h4>
						{isLogin ? (
							<AuthLogin closeForm={toggle} />
						) : isRegister ? (
							<AuthRegister closeForm={toggle} />
						) : (
							<AuthReset closeForm={toggle} />
						)}
					</div>
					{isLogin && (
						<button
							type="button"
							className={styles.reset}
							onClick={() => setType('reset')}
						>
							Сбросить пароль
						</button>
					)}
					<div className={styles.line}>
						<span>{AUTH_BASE.LABEL[type]}</span>
					</div>
					<button
						type="button"
						className={styles.change}
						onClick={() => setType(isLogin ? 'register' : 'login')}
					>
						{isLogin ? (
							<>
								<UserPlusIcon />
								Зарегистрироваться
							</>
						) : (
							<>
								<KeyIcon />
								Войти
							</>
						)}
					</button>
				</div>
			</Container>
		</Portal>
	)
}

export default Auth
