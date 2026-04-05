import { ACCOUNT_EDIT_PROFILE_BASE } from '@/base/content/account/account-profile.base'
import Container from '@/components/common/container/Container'
import Image from '@/components/common/image/Image'
import Field from '@/components/elements/form/field/Field'
import MaskField from '@/components/elements/form/mask-field/MaskField'
import Upload from '@/components/elements/form/upload/Upload'
import Loader from '@/components/elements/loader/Loader'
import XIcon from '@/components/icons/other/XIcon'
import type { IEditProfileForm } from '@/shared/interfaces/components/templates/form/form.interface'
import { formatFile } from '@/utils/formats/file/format-file.util'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import type { FC } from 'react'
import Portal from '../../portal/Portal'
import styles from './EditProfileForm.module.scss'

const EditProfileForm: FC<IEditProfileForm> = ({ state, form }) => {
	return (
		<Portal>
			<Container className={styles.overlay} size="full">
				<div ref={state.ref} className={styles.box}>
					<div className={styles.head}>
						<h3 className={styles.heading}>Обновление профиля</h3>
						<button
							ref={state.buttonRef}
							className={styles.close}
							onClick={state.toggle}
						>
							<XIcon />
						</button>
					</div>
					<form
						className={styles.form}
						onSubmit={form.handleSubmit(form.onSubmit)}
					>
						<Upload
							className={styles.upload}
							mediaClassName={styles.media}
							onChange={(file) => form.setValue('new_avatar', file)}
						>
							{form.newAvatarPath ? (
								<Image
									src={form.newAvatarPath}
									decoding="async"
									loading="lazy"
								/>
							) : (
								<Image
									{...formatFile(
										{
											filename_disk: form.oldAvatarPath as any,
										},
										{
											width: 180,
											height: 180,
										}
									)}
									decoding="async"
									loading="lazy"
								/>
							)}
						</Upload>
						<div className={styles.row}>
							<Field
								{...form.register(
									'first_name',
									FORM_VALIDATIONS.LENGTH({
										required:
											ACCOUNT_EDIT_PROFILE_BASE.FIRST_NAME.VALIDATIONS.REQUIRED,
										maxLength: {
											value: 100,
											message:
												ACCOUNT_EDIT_PROFILE_BASE.FIRST_NAME.VALIDATIONS
													.MAX_LENGTH,
										},
									})
								)}
								inputClassName={styles.input}
								placeholder={ACCOUNT_EDIT_PROFILE_BASE.FIRST_NAME.PLACEHOLDER}
								error={form.errors.first_name}
							/>
							<Field
								{...form.register(
									'last_name',
									FORM_VALIDATIONS.LENGTH({
										required:
											ACCOUNT_EDIT_PROFILE_BASE.LAST_NAME.VALIDATIONS.REQUIRED,
										maxLength: {
											value: 100,
											message:
												ACCOUNT_EDIT_PROFILE_BASE.LAST_NAME.VALIDATIONS
													.MAX_LENGTH,
										},
									})
								)}
								inputClassName={styles.input}
								placeholder={ACCOUNT_EDIT_PROFILE_BASE.LAST_NAME.PLACEHOLDER}
								error={form.errors.last_name}
							/>
						</div>
						<div className={styles.row}>
							<MaskField
								{...form.register(
									'whatsapp',
									FORM_VALIDATIONS.PHONE({
										message:
											ACCOUNT_EDIT_PROFILE_BASE.WHATSAPP.VALIDATIONS.REGEX,
									})
								)}
								inputClassName={styles.input}
								placeholder={ACCOUNT_EDIT_PROFILE_BASE.WHATSAPP.PLACEHOLDER}
								error={form.errors.whatsapp}
								settings={{
									mask: '+7 (___) ___-__-__',
									replacement: { _: /\d/ },
								}}
							/>
							<MaskField
								{...form.register(
									'max',
									FORM_VALIDATIONS.PHONE({
										message: ACCOUNT_EDIT_PROFILE_BASE.MAX.VALIDATIONS.REGEX,
									})
								)}
								inputClassName={styles.input}
								placeholder={ACCOUNT_EDIT_PROFILE_BASE.MAX.PLACEHOLDER}
								error={form.errors.max}
								settings={{
									mask: '+7 (___) ___-__-__',
									replacement: { _: /\d/ },
								}}
							/>
						</div>
						<div className={styles.row}>
							<MaskField
								{...form.register(
									'telegram',
									FORM_VALIDATIONS.PHONE({
										message:
											ACCOUNT_EDIT_PROFILE_BASE.TELEGRAM.VALIDATIONS.REGEX,
									})
								)}
								inputClassName={styles.input}
								placeholder={ACCOUNT_EDIT_PROFILE_BASE.TELEGRAM.PLACEHOLDER}
								error={form.errors.telegram}
								settings={{
									mask: '+7 (___) ___-__-__',
									replacement: { _: /\d/ },
								}}
							/>
							<Field
								{...form.register(
									'website',
									FORM_VALIDATIONS.WEBSITE({
										message:
											ACCOUNT_EDIT_PROFILE_BASE.WEBSITE.VALIDATIONS.REGEX,
									})
								)}
								inputClassName={styles.input}
								placeholder={ACCOUNT_EDIT_PROFILE_BASE.WEBSITE.PLACEHOLDER}
								error={form.errors.website}
							/>
						</div>
						{form.isLoading ? (
							<div className={styles.submit}>
								<Loader className={styles.loader} />
							</div>
						) : (
							<button className={styles.submit}>Обновить</button>
						)}
					</form>
				</div>
			</Container>
		</Portal>
	)
}

export default EditProfileForm
