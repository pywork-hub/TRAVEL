import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class Price {
	@Field(() => Int)
	room: number

	@Field(() => Int)
	year: number

	@Field(() => Int)
	month: number

	@Field(() => Int)
	price: number
}
