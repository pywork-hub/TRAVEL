import { Field, InputType } from '@nestjs/graphql'
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class TwilioVerifyInput {
	@Field(() => String)
	@IsString(MESSAGES.FIELD.TYPE('Phone', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Phone'))
	phone: string

	@Field(() => Boolean, { nullable: true })
	@IsOptional()
	@IsBoolean(MESSAGES.FIELD.TYPE('Unique field', 'boolean'))
	is_unique?: boolean

	@Field(() => Boolean, { nullable: true })
	@IsOptional()
	@IsBoolean(MESSAGES.FIELD.TYPE('Exist field', 'boolean'))
	is_exist?: boolean
}
