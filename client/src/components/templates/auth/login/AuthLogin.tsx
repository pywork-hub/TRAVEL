import { AUTH_BASE } from '@/base/content/auth/auth.base'
import Checkbox from '@/components/elements/form/checkbox/Checkbox'
import Field from '@/components/elements/form/field/Field'
import MaskField from '@/components/elements/form/mask-field/MaskField'
import Password from '@/components/elements/form/password/Password'
import Loader from '@/components/elements/loader/Loader'
import EmailIcon from '@/components/icons/other/EmailIcon'
import PhoneIcon from '@/components/icons/other/PhoneIcon'
import { useJwtAuthLogin } from '@/hooks/api/server/auth/jwt/useJwtAuthLogin.hook'
import type { IAuthForm } from '@/shared/interfaces/components/templates/auth/auth.interface'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import type { FC } from 'react'
import styles from '../Auth.module.scss'

const AuthLogin: FC<IAuthForm> = ({ closeForm }) => {
	const {
		handleSubmit,
		register,
		errors,
		isPhone,
		isLoading,
		changeType,
		onSubmit,
	} = useJwtAuthLogin({ closeForm })

	return (
		<form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
			<div className={styles.row}>
				{isPhone ? (
					<MaskField
						{...register(
							'phone',
							FORM_VALIDATIONS.PHONE({
								required: AUTH_BASE.FIELDS.PHONE.VALIDATIONS.REQUIRED,
								message: AUTH_BASE.FIELDS.PHONE.VALIDATIONS.REGEX,
							})
						)}
						inputClassName={styles.field}
						placeholder={AUTH_BASE.FIELDS.PHONE.PLACEHOLDER}
						error={errors.phone}
						settings={{
							mask: '+7 (___) ___-__-__',
							replacement: { _: /\d/ },
						}}
					/>
				) : (
					<Field
						{...register(
							'email',
							FORM_VALIDATIONS.EMAIL({
								required: AUTH_BASE.FIELDS.EMAIL.VALIDATIONS.REQUIRED,
								message: AUTH_BASE.FIELDS.EMAIL.VALIDATIONS.REGEX,
							})
						)}
						inputClassName={styles.field}
						placeholder={AUTH_BASE.FIELDS.EMAIL.PLACEHOLDER}
						error={errors.email}
					/>
				)}
				<button type="button" className={styles.type} onClick={changeType}>
					{isPhone ? <EmailIcon /> : <PhoneIcon />}
				</button>
			</div>
			<Password
				{...register(
					'password',
					FORM_VALIDATIONS.LENGTH({
						required: AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.REQUIRED.DEFAULT,
						minLength: {
							value: 6,
							message: AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.MIN_LENGTH,
						},
						maxLength: {
							value: 30,
							message: AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.MAX_LENGTH,
						},
					})
				)}
				boxClassName={styles.password}
				inputClassName={styles.input}
				switchClassName={styles.switch}
				placeholder={AUTH_BASE.FIELDS.PASSWORD.PLACEHOLDER.DEFAULT}
				error={errors.password}
			/>
			<Checkbox
				{...register('is_remember')}
				className={styles.remember}
				inputClassName={styles.checkbox}
				labelClassName={styles.label}
				label={AUTH_BASE.FIELDS.IS_REMEMBER}
				error={errors.is_remember}
			/>
			{isLoading ? (
				<div className={styles.submit}>
					<Loader className={styles.loader} />
				</div>
			) : (
				<button className={styles.submit}>Подтвердить</button>
			)}
		</form>
	)
}

export default AuthLogin
