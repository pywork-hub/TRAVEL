import { Field, InputType } from '@nestjs/graphql'
import { IsString } from 'class-validator'

@InputType()
export class EditAccordionInput {
	@Field(() => String)
	@IsString()
	heading: string

	@Field(() => String)
	@IsString()
	description: string
}
