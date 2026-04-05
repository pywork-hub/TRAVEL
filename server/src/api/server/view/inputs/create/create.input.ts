import { Field, InputType, Int } from '@nestjs/graphql'
import { IsNumber, IsOptional, IsString } from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class CreateViewInput {
	@Field(() => Int, { nullable: true })
	@IsNumber({}, MESSAGES.FIELD.TYPE('Property', 'number'))
	@IsOptional()
	property_id?: number

	@Field(() => String, { nullable: true })
	@IsString(MESSAGES.FIELD.TYPE('Subdomain', 'string'))
	@IsOptional()
	subdomain?: string
}
