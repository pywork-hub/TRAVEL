import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class File {
	@Field(() => String)
	id: string

	@Field(() => String)
	filename_disk: string
}
