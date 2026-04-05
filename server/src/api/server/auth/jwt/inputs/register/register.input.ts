import { Field, InputType } from '@nestjs/graphql'
import {
	IsBoolean,
	IsEmail,
	IsNotEmpty,
	IsOptional,
	IsString,
	Length,
	MaxLength,
	MinLength,
} from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class JwtRegisterInput {
	@Field(() => String)
	@MaxLength(100, MESSAGES.FIELD.LENGTH.MAX('First name', 100))
	@IsString(MESSAGES.FIELD.TYPE('First name', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('First Name'))
	first_name: string

	@Field(() => String)
	@MaxLength(100, MESSAGES.FIELD.LENGTH.MAX('Last name', 100))
	@IsString(MESSAGES.FIELD.TYPE('Last name', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Last name'))
	last_name: string

	@Field(() => String)
	@MaxLength(100, MESSAGES.FIELD.LENGTH.MAX('E-mail', 100))
	@IsEmail({}, MESSAGES.FIELD.VALID('e-mail address'))
	@IsString(MESSAGES.FIELD.TYPE('E-mail', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('E-mail'))
	email: string

	@Field(() => String)
	@IsString(MESSAGES.FIELD.TYPE('Phone', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Phone'))
	phone: string

	@Field(() => String)
	@Length(6, 6, MESSAGES.FIELD.LENGTH.EXACT('E-mail verification code', 6))
	@IsString(MESSAGES.FIELD.TYPE('E-mail verification code', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('E-mail verification code'))
	email_code: string

	@Field(() => String)
	@Length(6, 6, MESSAGES.FIELD.LENGTH.EXACT('Phone verification code', 6))
	@IsString(MESSAGES.FIELD.TYPE('Phone verification code', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Phone verification code'))
	phone_code: string

	@Field(() => String)
	@MaxLength(30, MESSAGES.FIELD.LENGTH.MAX('Password', 30))
	@MinLength(6, MESSAGES.FIELD.LENGTH.MIN('Password', 6))
	@IsString(MESSAGES.FIELD.TYPE('Password', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Password'))
	password: string

	@Field(() => String)
	@MaxLength(30, MESSAGES.FIELD.LENGTH.MAX('Confirm password', 30))
	@MinLength(6, MESSAGES.FIELD.LENGTH.MIN('Confirm password', 6))
	@IsString(MESSAGES.FIELD.TYPE('Confirm password', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Confirm password'))
	confirm_password: string

	@Field(() => Boolean, { nullable: true })
	@IsOptional()
	@IsBoolean(MESSAGES.FIELD.TYPE('Remember field', 'boolean'))
	is_remember?: boolean
}
