import { Field, InputType, Int } from '@nestjs/graphql'

@InputType()
export class EditPriceInput {
	@Field(() => Int)
	year: number

	@Field(() => Int)
	month: number

	@Field(() => Int)
	price: number
}
