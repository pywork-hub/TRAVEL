import { Field, InputType, Int } from '@nestjs/graphql'
import { IsNotEmpty, IsNumber, IsString } from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class ChangeRequestStatusInput {
	@Field(() => Int)
	@IsNumber({}, MESSAGES.FIELD.TYPE('Request', 'number'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Request'))
	request_id: number

	@Field(() => String)
	@IsString(MESSAGES.FIELD.TYPE('Status', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Status'))
	status: string
}
