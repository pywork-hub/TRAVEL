import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class EditBed {
	@Field(() => String)
	count: string

	@Field(() => String)
	bed: string
}
