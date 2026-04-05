import { GUESTS_COUNT } from '@/base/common/common.base'
import { CURRENT_PROPERTY_FORM_BASE } from '@/base/content/property/current-property.base'
import Container from '@/components/common/container/Container'
import Select from '@/components/elements/form/select/Select'
import Textarea from '@/components/elements/form/textarea/Textarea'
import Loader from '@/components/elements/loader/Loader'
import XIcon from '@/components/icons/other/XIcon'
import type { ILeaveRequestForm } from '@/shared/interfaces/components/templates/form/form.interface'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import type { FC } from 'react'
import { Controller } from 'react-hook-form'
import Portal from '../../portal/Portal'
import styles from './LeaveRequestForm.module.scss'

const LeaveRequestForm: FC<ILeaveRequestForm> = ({ options, state, form }) => {
	return (
		<Portal>
			<Container className={styles.overlay} size="full">
				<div ref={state.ref} className={styles.box}>
					<div className={styles.head}>
						<h3 className={styles.heading}>Оставить заявку</h3>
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
						<Controller
							defaultValue="1"
							name="guests_count"
							control={form.control}
							render={({
								field: { value, onChange },
								fieldState: { error },
							}) => (
								<Select
									toggleClassName={styles.toggle}
									listClassName={styles.list}
									itemClassName={styles.item}
									buttonClassName={styles.button}
									options={GUESTS_COUNT}
									value={value}
									onChange={onChange}
									error={error}
								/>
							)}
							rules={FORM_VALIDATIONS.NUMBER({
								required:
									CURRENT_PROPERTY_FORM_BASE.REQUEST.GUESTS_COUNT.VALIDATIONS
										.REQUIRED,
							})}
						/>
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
							inputClassName={styles.textarea}
							placeholder={CURRENT_PROPERTY_FORM_BASE.COMPLAINT.PLACEHOLDER}
							error={form.errors.comment}
						/>
						{form.isLoading ? (
							<div className={styles.submit}>
								<Loader className={styles.loader} />
							</div>
						) : (
							<button className={styles.submit}>Оставить заявку</button>
						)}
					</form>
				</div>
			</Container>
		</Portal>
	)
}

export default LeaveRequestForm
