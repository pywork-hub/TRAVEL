import { ACCOUNT_REVIEWS_FORM_BASE } from '@/base/content/account/account-reviews.base'
import Image from '@/components/common/image/Image'
import Textarea from '@/components/elements/form/textarea/Textarea'
import Rating from '@/components/elements/rating/Rating'
import PencilIcon from '@/components/icons/other/PencilIcon'
import type { IReview } from '@/shared/interfaces/components/parts/review/review.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import type { FC } from 'react'
import styles from './Review.module.scss'

const Review: FC<IReview> = ({
	className,
	review,
	isLoading,
	onReply,
	isForm,
	form,
}) => {
	return (
		<li className={formatClassName([styles.review, className])}>
			<div className={styles.content}>
				<div className={styles.box}>
					<div className={styles.author}>
						<div className={styles.avatar}>
							<Image
								{...formatFile(review.author.avatar, {
									width: 60,
									height: 60,
								})}
								decoding="async"
								loading="lazy"
							/>
						</div>
						<h5 className={styles.name}>
							{review.author.first_name} {review.author.last_name}
						</h5>
					</div>
					<p className={styles.comment}>{review.comment}</p>
				</div>
				<Rating
					className={styles.rate}
					itemClassName={styles.rating}
					rating={review.rating}
				/>
			</div>
			{review.reply ? (
				<div className={styles.reply}>
					<div className={styles.info}>
						<div className={styles.avatar}>
							<Image
								{...formatFile(review.property.owner.avatar, {
									width: 45,
									height: 45,
								})}
								decoding="async"
								loading="lazy"
							/>
						</div>
						<h5 className={styles.owner}>
							{review.property.owner.first_name}{' '}
							{review.property.owner.last_name}
						</h5>
					</div>
					<p className={styles.comment}>{review.reply}</p>
				</div>
			) : (
				form &&
				onReply &&
				(isForm ? (
					<form onSubmit={form.handleSubmit(form.onSubmit)}>
						<Textarea
							{...form.register(
								'comment',
								FORM_VALIDATIONS.LENGTH({
									required:
										ACCOUNT_REVIEWS_FORM_BASE.COMMENT.VALIDATIONS.REQUIRED,
									minLength: {
										value: 100,
										message:
											ACCOUNT_REVIEWS_FORM_BASE.COMMENT.VALIDATIONS.MIN_LENGTH,
									},
									maxLength: {
										value: 300,
										message:
											ACCOUNT_REVIEWS_FORM_BASE.COMMENT.VALIDATIONS.MAX_LENGTH,
									},
								})
							)}
							inputClassName={styles.textarea}
							placeholder={ACCOUNT_REVIEWS_FORM_BASE.COMMENT.PLACEHOLDER}
							error={form.errors.comment}
						/>
						{isLoading ? (
							<div className={styles.answer}>
								<PencilIcon />
								<span>Ответить</span>
							</div>
						) : (
							<button className={styles.answer}>
								<PencilIcon />
								<span>Ответить</span>
							</button>
						)}
					</form>
				) : (
					<button type="button" className={styles.answer} onClick={onReply}>
						<PencilIcon />
						<span>Ответить</span>
					</button>
				))
			)}
		</li>
	)
}

export default Review
