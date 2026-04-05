import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class UpdatePriceInput {
	@Field(() => Int)
	room: number

	@Field(() => Int)
	year: number

	@Field(() => Int)
	month: number

	@Field(() => Int)
	price: number
}
