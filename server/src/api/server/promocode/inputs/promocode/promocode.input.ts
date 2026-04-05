import { Field, InputType } from '@nestjs/graphql'
import { IsNotEmpty } from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class ApplyPromocodeInput {
	@Field(() => String)
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Code'))
	code: string
}
