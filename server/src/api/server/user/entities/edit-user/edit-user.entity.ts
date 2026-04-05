import { Field, ObjectType } from '@nestjs/graphql'
import { Image } from 'src/entities/image/image.entity'

@ObjectType()
export class EditUser {
	@Field(() => Image)
	avatar: Image

	@Field(() => String)
	first_name: string

	@Field(() => String)
	last_name: string

	@Field(() => String, { nullable: true })
	whatsapp?: string

	@Field(() => String, { nullable: true })
	max?: string

	@Field(() => String, { nullable: true })
	telegram?: string

	@Field(() => String, { nullable: true })
	website?: string
}
