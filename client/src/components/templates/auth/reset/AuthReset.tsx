import { AUTH_BASE } from '@/base/content/auth/auth.base'
import Field from '@/components/elements/form/field/Field'
import MaskField from '@/components/elements/form/mask-field/MaskField'
import Password from '@/components/elements/form/password/Password'
import Loader from '@/components/elements/loader/Loader'
import EmailIcon from '@/components/icons/other/EmailIcon'
import PhoneIcon from '@/components/icons/other/PhoneIcon'
import { useJwtAuthReset } from '@/hooks/api/server/auth/jwt/useJwtAuthReset.hook'
import type { IAuthForm } from '@/shared/interfaces/components/templates/auth/auth.interface'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import type { FC } from 'react'
import styles from '../Auth.module.scss'

const AuthReset: FC<IAuthForm> = ({ closeForm }) => {
	const {
		newPassword,
		confirmNewPassword,
		handleSubmit,
		register,
		errors,
		isPhone,
		formStep,
		isLoading,
		changeType,
		onSubmit,
	} = useJwtAuthReset({ closeForm })

	return (
		<form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
			{formStep === 1 ? (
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
			) : formStep === 2 ? (
				isPhone ? (
					<Field
						{...register(
							'code',
							FORM_VALIDATIONS.TWILIO_VERIFICATION_CODE({
								required:
									AUTH_BASE.FIELDS.TWILIO_VERIFICATION_CODE.PHONE.VALIDATIONS
										.REQUIRED,
								message:
									AUTH_BASE.FIELDS.TWILIO_VERIFICATION_CODE.PHONE.VALIDATIONS
										.REGEX,
							})
						)}
						inputClassName={styles.field}
						placeholder={
							AUTH_BASE.FIELDS.TWILIO_VERIFICATION_CODE.PHONE.PLACEHOLDER
						}
						error={errors.code}
					/>
				) : (
					<Field
						{...register(
							'code',
							FORM_VALIDATIONS.TWILIO_VERIFICATION_CODE({
								required:
									AUTH_BASE.FIELDS.TWILIO_VERIFICATION_CODE.EMAIL.VALIDATIONS
										.REQUIRED,
								message:
									AUTH_BASE.FIELDS.TWILIO_VERIFICATION_CODE.EMAIL.VALIDATIONS
										.REGEX,
							})
						)}
						inputClassName={styles.field}
						placeholder={
							AUTH_BASE.FIELDS.TWILIO_VERIFICATION_CODE.EMAIL.PLACEHOLDER
						}
						error={errors.code}
					/>
				)
			) : (
				<>
					<Password
						{...register('new_password', {
							...FORM_VALIDATIONS.MATCH({
								matchValue: confirmNewPassword,
								message: AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.MISMATCH,
							}),
							...FORM_VALIDATIONS.LENGTH({
								required: AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.REQUIRED.NEW,
								minLength: {
									value: 6,
									message: AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.MIN_LENGTH,
								},
								maxLength: {
									value: 30,
									message: AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.MAX_LENGTH,
								},
							}),
						})}
						boxClassName={styles.password}
						inputClassName={styles.input}
						switchClassName={styles.switch}
						placeholder={AUTH_BASE.FIELDS.PASSWORD.PLACEHOLDER.NEW}
						error={errors.new_password}
					/>
					<Password
						{...register('confirm_new_password', {
							...FORM_VALIDATIONS.MATCH({
								matchValue: newPassword,
								message: AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.MISMATCH,
							}),
							...FORM_VALIDATIONS.LENGTH({
								required:
									AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.REQUIRED.NEW_CONFIRM,
								minLength: {
									value: 6,
									message: AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.MIN_LENGTH,
								},
								maxLength: {
									value: 30,
									message: AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.MAX_LENGTH,
								},
							}),
						})}
						boxClassName={styles.password}
						inputClassName={styles.input}
						switchClassName={styles.switch}
						placeholder={AUTH_BASE.FIELDS.PASSWORD.PLACEHOLDER.NEW_CONFIRM}
						error={errors.confirm_new_password}
					/>
				</>
			)}
			{isLoading ? (
				<div className={styles.submit}>
					<Loader className={styles.loader} />
				</div>
			) : (
				<button className={styles.submit}>
					{formStep === 1
						? 'Отправить код'
						: formStep === 2
						? 'Подтвердить'
						: 'Сбросить пароль'}
				</button>
			)}
		</form>
	)
}

export default AuthReset
