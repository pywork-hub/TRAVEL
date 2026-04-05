import { Field, InputType } from '@nestjs/graphql'
import {
	IsEmail,
	IsNotEmpty,
	IsString,
	MaxLength,
	MinLength,
	ValidateIf,
} from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class JwtResetInput {
	@Field(() => String, { nullable: true })
	@ValidateIf((o) => !o.phone)
	@MaxLength(100, MESSAGES.FIELD.LENGTH.MAX('E-mail', 100))
	@IsEmail({}, MESSAGES.FIELD.VALID('e-mail address'))
	@IsString(MESSAGES.FIELD.TYPE('E-mail', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('E-mail'))
	email?: string

	@Field(() => String, { nullable: true })
	@ValidateIf((o) => !o.email)
	@IsString(MESSAGES.FIELD.TYPE('Phone', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Phone'))
	phone?: string

	@Field(() => String)
	@MaxLength(30, MESSAGES.FIELD.LENGTH.MAX('New password', 30))
	@MinLength(6, MESSAGES.FIELD.LENGTH.MIN('New password', 6))
	@IsString(MESSAGES.FIELD.TYPE('New password', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('New password'))
	new_password: string

	@Field(() => String)
	@MaxLength(30, MESSAGES.FIELD.LENGTH.MAX('Confirm new password', 30))
	@MinLength(6, MESSAGES.FIELD.LENGTH.MIN('Confirm new password', 6))
	@IsString(MESSAGES.FIELD.TYPE('Confirm new password', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Confirm new password'))
	confirm_new_password: string
}
