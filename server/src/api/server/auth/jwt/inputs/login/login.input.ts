import { Field, InputType } from '@nestjs/graphql'
import {
	IsBoolean,
	IsEmail,
	IsNotEmpty,
	IsOptional,
	IsString,
	MaxLength,
	MinLength,
	ValidateIf,
} from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class JwtLoginInput {
	@Field(() => String, { nullable: true })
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
	@MaxLength(30, MESSAGES.FIELD.LENGTH.MAX('Password', 30))
	@MinLength(6, MESSAGES.FIELD.LENGTH.MIN('Password', 6))
	@IsString(MESSAGES.FIELD.TYPE('Password', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Password'))
	password: string

	@Field(() => Boolean, { nullable: true })
	@IsOptional()
	@IsBoolean(MESSAGES.FIELD.TYPE('Remember field', 'boolean'))
	is_remember?: boolean
}
