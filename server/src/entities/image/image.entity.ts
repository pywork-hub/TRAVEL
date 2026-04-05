import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class Image {
	@Field(() => String)
	filename_disk: string

	@Field(() => String, { nullable: true })
	description?: string
}
