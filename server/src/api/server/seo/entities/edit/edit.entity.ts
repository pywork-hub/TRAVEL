import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class EditSeo {
	@Field(() => Int)
	id: number

	@Field(() => String)
	title: string

	@Field(() => String)
	description: string
}
