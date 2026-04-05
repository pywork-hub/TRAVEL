import { Field, InputType } from '@nestjs/graphql'
import {
	IsEmail,
	IsNotEmpty,
	IsString,
	Length,
	MaxLength,
} from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class MailerConfirmInput {
	@Field(() => String)
	@MaxLength(100, MESSAGES.FIELD.LENGTH.MAX('E-mail', 100))
	@IsEmail({}, MESSAGES.FIELD.VALID('e-mail address'))
	@IsString(MESSAGES.FIELD.TYPE('E-mail', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('E-mail'))
	email: string

	@Field(() => String)
	@Length(6, 6, MESSAGES.FIELD.LENGTH.EXACT('E-mail verification code', 6))
	@IsString(MESSAGES.FIELD.TYPE('E-mail verification code', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('E-mail verification code'))
	code: string
}
