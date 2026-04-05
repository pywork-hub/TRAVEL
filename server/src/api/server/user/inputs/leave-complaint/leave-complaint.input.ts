import { Field, InputType } from '@nestjs/graphql'
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class LeaveComplaintInput {
	@Field(() => String)
	@MaxLength(500, MESSAGES.FIELD.LENGTH.MAX('Comment', 500))
	@MinLength(100, MESSAGES.FIELD.LENGTH.MIN('Comment', 100))
	@IsString(MESSAGES.FIELD.TYPE('Comment', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Comment'))
	comment: string
}
