import { Field, InputType, Int } from '@nestjs/graphql'
import {
	IsNotEmpty,
	IsNumber,
	IsString,
	MaxLength,
	MinLength,
} from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class AnswerReviewInput {
	@Field(() => Int)
	@IsNumber({}, MESSAGES.FIELD.TYPE('Review', 'number'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Review'))
	review_id: number

	@Field(() => String)
	@MaxLength(300, MESSAGES.FIELD.LENGTH.MAX('Comment', 300))
	@MinLength(100, MESSAGES.FIELD.LENGTH.MIN('Comment', 100))
	@IsString(MESSAGES.FIELD.TYPE('Comment', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Comment'))
	comment: string
}
