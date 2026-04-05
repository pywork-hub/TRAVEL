import { Field, InputType, Int } from '@nestjs/graphql'
import {
	IsNotEmpty,
	IsNumber,
	IsString,
	Max,
	MaxLength,
	Min,
	MinLength,
} from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class LeaveReviewInput {
	@Field(() => Int)
	@IsNumber({}, MESSAGES.FIELD.TYPE('Property', 'number'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Property'))
	property_id: number

	@Field(() => Int)
	@Min(1, MESSAGES.FIELD.NUMBER.MIN('Rating', 1))
	@Max(5, MESSAGES.FIELD.NUMBER.MAX('Rating', 5))
	@IsNumber({}, MESSAGES.FIELD.TYPE('Rating', 'number'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Rating'))
	rating: number

	@Field(() => String)
	@MaxLength(300, MESSAGES.FIELD.LENGTH.MAX('Comment', 300))
	@MinLength(100, MESSAGES.FIELD.LENGTH.MIN('Comment', 100))
	@IsString(MESSAGES.FIELD.TYPE('Comment', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Comment'))
	comment: string
}
