import { Field, Int, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class PropertyId {
	@Field(() => Int)
	properties_id: number | null
}
