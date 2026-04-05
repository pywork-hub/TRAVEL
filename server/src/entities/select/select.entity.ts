import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class SelectItem {
	@Field(() => String)
	label: string

	@Field(() => String)
	value: string
}
