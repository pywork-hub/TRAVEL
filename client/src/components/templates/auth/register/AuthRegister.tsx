import { AUTH_BASE } from '@/base/content/auth/auth.base'
import Checkbox from '@/components/elements/form/checkbox/Checkbox'
import Field from '@/components/elements/form/field/Field'
import MaskField from '@/components/elements/form/mask-field/MaskField'
import Password from '@/components/elements/form/password/Password'
import Loader from '@/components/elements/loader/Loader'
import { useJwtAuthRegister } from '@/hooks/api/server/auth/jwt/useJwtAuthRegister.hook'
import type { IAuthForm } from '@/shared/interfaces/components/templates/auth/auth.interface'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import type { FC } from 'react'
import styles from '../Auth.module.scss'

const AuthRegister: FC<IAuthForm> = ({ closeForm }) => {
	const {
		password,
		confirmPassword,
		handleSubmit,
		register,
		errors,
		isVerification,
		isLoading,
		onSubmit,
	} = useJwtAuthRegister({ closeForm })

	return (
		<form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
			{isVerification ? (
				<>
					<Field
						{...register(
							'email_code',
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
						error={errors.email_code}
					/>
					<Field
						{...register(
							'phone_code',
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
						error={errors.phone_code}
					/>
				</>
			) : (
				<>
					<Field
						{...register(
							'first_name',
							FORM_VALIDATIONS.LENGTH({
								required: AUTH_BASE.FIELDS.FIRST_NAME.VALIDATIONS.REQUIRED,
								maxLength: {
									value: 100,
									message: AUTH_BASE.FIELDS.FIRST_NAME.VALIDATIONS.MAX_LENGTH,
								},
							})
						)}
						inputClassName={styles.field}
						placeholder={AUTH_BASE.FIELDS.FIRST_NAME.PLACEHOLDER}
						error={errors.first_name}
					/>
					<Field
						{...register(
							'last_name',
							FORM_VALIDATIONS.LENGTH({
								required: AUTH_BASE.FIELDS.LAST_NAME.VALIDATIONS.REQUIRED,
								maxLength: {
									value: 100,
									message: AUTH_BASE.FIELDS.LAST_NAME.VALIDATIONS.MAX_LENGTH,
								},
							})
						)}
						inputClassName={styles.field}
						placeholder={AUTH_BASE.FIELDS.LAST_NAME.PLACEHOLDER}
						error={errors.last_name}
					/>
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
					<Password
						{...register('password', {
							...FORM_VALIDATIONS.MATCH({
								matchValue: confirmPassword,
								message: AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.MISMATCH,
							}),
							...FORM_VALIDATIONS.LENGTH({
								required:
									AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.REQUIRED.DEFAULT,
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
						placeholder={AUTH_BASE.FIELDS.PASSWORD.PLACEHOLDER.DEFAULT}
						error={errors.password}
					/>
					<Password
						{...register('confirm_password', {
							...FORM_VALIDATIONS.MATCH({
								matchValue: password,
								message: AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.MISMATCH,
							}),
							...FORM_VALIDATIONS.LENGTH({
								required:
									AUTH_BASE.FIELDS.PASSWORD.VALIDATIONS.REQUIRED.CONFIRM,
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
						placeholder={AUTH_BASE.FIELDS.PASSWORD.PLACEHOLDER.CONFIRM}
						error={errors.confirm_password}
					/>
					<Checkbox
						{...register('is_remember')}
						className={styles.remember}
						inputClassName={styles.checkbox}
						labelClassName={styles.label}
						label={AUTH_BASE.FIELDS.IS_REMEMBER}
						error={errors.is_remember}
					/>
				</>
			)}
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

export default AuthRegister
