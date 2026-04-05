import type { ReviewFragment } from '@/__generated__/directus/output'
import type { AnswerReviewInput } from '@/__generated__/server/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type {
	Control,
	FieldErrors,
	SubmitHandler,
	UseFormHandleSubmit,
	UseFormRegister,
} from 'react-hook-form'

export interface IReview extends IClassName {
	review: ReviewFragment
	isLoading?: boolean
	onReply?: () => void
	isForm?: boolean
	form?: {
		control: Control<AnswerReviewInput, any, AnswerReviewInput>
		register: UseFormRegister<AnswerReviewInput>
		errors: FieldErrors<AnswerReviewInput>
		handleSubmit: UseFormHandleSubmit<AnswerReviewInput, AnswerReviewInput>
		onSubmit: SubmitHandler<AnswerReviewInput>
	}
}
