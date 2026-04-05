import { CURRENT_PROPERTY_FORM_BASE } from '@/base/content/property/current-property.base'
import Container from '@/components/common/container/Container'
import Rating from '@/components/elements/form/rating/Rating'
import Textarea from '@/components/elements/form/textarea/Textarea'
import Loader from '@/components/elements/loader/Loader'
import XIcon from '@/components/icons/other/XIcon'
import type { ILeaveReviewForm } from '@/shared/interfaces/components/templates/form/form.interface'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import type { FC } from 'react'
import { Controller } from 'react-hook-form'
import Portal from '../../portal/Portal'
import styles from './LeaveReviewForm.module.scss'

const LeaveReviewForm: FC<ILeaveReviewForm> = ({ state, form }) => {
	return (
		<Portal>
			<Container className={styles.overlay} size="full">
				<div ref={state.ref} className={styles.box}>
					<div className={styles.head}>
						<h3 className={styles.heading}>Оставить отзыв</h3>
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
							name="rating"
							control={form.control}
							render={({
								field: { value, onChange },
								fieldState: { error },
							}) => (
								<Rating
									className={styles.rating}
									listClassName={styles.stars}
									buttonClassName={styles.star}
									buttonActiveClassName={styles.filled}
									label={CURRENT_PROPERTY_FORM_BASE.REVIEW.RATING.LABEL}
									value={value}
									onChange={onChange}
									error={error}
								/>
							)}
							rules={FORM_VALIDATIONS.LENGTH({
								required:
									CURRENT_PROPERTY_FORM_BASE.REVIEW.RATING.VALIDATIONS.REQUIRED,
								minLength: {
									value: 1,
									message:
										CURRENT_PROPERTY_FORM_BASE.REVIEW.RATING.VALIDATIONS
											.MIN_LENGTH,
								},
								maxLength: {
									value: 5,
									message:
										CURRENT_PROPERTY_FORM_BASE.REVIEW.RATING.VALIDATIONS
											.MAX_LENGTH,
								},
							})}
						/>
						<Textarea
							{...form.register(
								'comment',
								FORM_VALIDATIONS.LENGTH({
									required:
										CURRENT_PROPERTY_FORM_BASE.REVIEW.COMMENT.VALIDATIONS
											.REQUIRED,
									minLength: {
										value: 100,
										message:
											CURRENT_PROPERTY_FORM_BASE.REVIEW.COMMENT.VALIDATIONS
												.MIN_LENGTH,
									},
									maxLength: {
										value: 300,
										message:
											CURRENT_PROPERTY_FORM_BASE.REVIEW.COMMENT.VALIDATIONS
												.MAX_LENGTH,
									},
								})
							)}
							inputClassName={styles.comment}
							placeholder={
								CURRENT_PROPERTY_FORM_BASE.REVIEW.COMMENT.PLACEHOLDER
							}
							error={form.errors.comment}
						/>
						{form.isLoading ? (
							<div className={styles.submit}>
								<Loader className={styles.loader} />
							</div>
						) : (
							<button className={styles.submit}>Оставить отзыв</button>
						)}
					</form>
				</div>
			</Container>
		</Portal>
	)
}

export default LeaveReviewForm
