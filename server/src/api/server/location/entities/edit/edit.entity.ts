import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class EditLocation {
	@Field(() => Int)
	id: number

	@Field(() => String)
	lat: string

	@Field(() => String)
	lng: string

	@Field(() => String)
	country: string

	@Field(() => String)
	city: string

	@Field(() => String)
	full_address: string
}
