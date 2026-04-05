import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class EditAccordion {
	@Field(() => String)
	heading: string

	@Field(() => String)
	description: string
}
