import { Field, InputType } from '@nestjs/graphql'
import {
	IsBoolean,
	IsEmail,
	IsNotEmpty,
	IsOptional,
	IsString,
	MaxLength,
} from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class MailerVerifyInput {
	@Field(() => String)
	@MaxLength(100, MESSAGES.FIELD.LENGTH.MAX('E-mail', 100))
	@IsEmail({}, MESSAGES.FIELD.VALID('e-mail address'))
	@IsString(MESSAGES.FIELD.TYPE('E-mail', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('E-mail'))
	email: string

	@Field(() => Boolean, { nullable: true })
	@IsOptional()
	@IsBoolean(MESSAGES.FIELD.TYPE('Unique field', 'boolean'))
	is_unique?: boolean

	@Field(() => Boolean, { nullable: true })
	@IsOptional()
	@IsBoolean(MESSAGES.FIELD.TYPE('Exist field', 'boolean'))
	is_exist?: boolean
}
