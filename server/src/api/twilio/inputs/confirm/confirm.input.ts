import { Field, InputType } from '@nestjs/graphql'
import { IsNotEmpty, IsString, Length } from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class TwilioConfirmInput {
	@Field(() => String)
	@IsString(MESSAGES.FIELD.TYPE('Phone', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Phone'))
	phone: string

	@Field(() => String)
	@Length(6, 6, MESSAGES.FIELD.LENGTH.EXACT('phone Verification code', 6))
	@IsString(MESSAGES.FIELD.TYPE('phone Verification code', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('phone Verification code'))
	code: string
}
