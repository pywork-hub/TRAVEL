import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class Promocode {
	@Field(() => Boolean)
	isFixed: boolean

	@Field(() => Int)
	value: number
}
