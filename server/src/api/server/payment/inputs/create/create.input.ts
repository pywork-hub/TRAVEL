import { Field, InputType, Int } from '@nestjs/graphql'
import { IsNotEmpty, IsOptional } from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class CreatePaymentInput {
	@Field(() => Int)
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('PropertyId'))
	propertyId: number

	@Field(() => String, { nullable: true })
	@IsOptional()
	code?: string
}
