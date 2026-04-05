import { CURRENT_PROPERTY_FORM_BASE } from '@/base/content/property/current-property.base'
import Container from '@/components/common/container/Container'
import Textarea from '@/components/elements/form/textarea/Textarea'
import Loader from '@/components/elements/loader/Loader'
import XIcon from '@/components/icons/other/XIcon'
import type { ILeaveComplaintForm } from '@/shared/interfaces/components/templates/form/form.interface'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import type { FC } from 'react'
import Portal from '../../portal/Portal'
import styles from './LeaveComplaintForm.module.scss'

const LeaveComplaintForm: FC<ILeaveComplaintForm> = ({ state, form }) => {
	return (
		<Portal>
			<Container className={styles.overlay} size="full">
				<div ref={state.ref} className={styles.box}>
					<div className={styles.head}>
						<h3 className={styles.heading}>Пожаловаться на объявление</h3>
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
						<Textarea
							{...form.register(
								'comment',
								FORM_VALIDATIONS.LENGTH({
									required:
										CURRENT_PROPERTY_FORM_BASE.COMPLAINT.VALIDATIONS.REQUIRED,
									minLength: {
										value: 100,
										message:
											CURRENT_PROPERTY_FORM_BASE.COMPLAINT.VALIDATIONS
												.MIN_LENGTH,
									},
									maxLength: {
										value: 500,
										message:
											CURRENT_PROPERTY_FORM_BASE.COMPLAINT.VALIDATIONS
												.MAX_LENGTH,
									},
								})
							)}
							inputClassName={styles.comment}
							placeholder={CURRENT_PROPERTY_FORM_BASE.COMPLAINT.PLACEHOLDER}
							error={form.errors.comment}
						/>
						{form.isLoading ? (
							<div className={styles.submit}>
								<Loader className={styles.loader} />
							</div>
						) : (
							<button className={styles.submit}>Отправить жалобу</button>
						)}
					</form>
				</div>
			</Container>
		</Portal>
	)
}

export default LeaveComplaintForm
