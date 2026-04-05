import { Field, Int, ObjectType } from '@nestjs/graphql'
import { Image } from 'src/entities/image/image.entity'

@ObjectType()
export class CurrentUser {
	@Field(() => String)
	first_name: string

	@Field(() => String)
	last_name: string

	@Field(() => String)
	email: string

	@Field(() => String)
	phone: string

	@Field(() => Image)
	avatar: Image

	@Field(() => [Int])
	favorites: number[]
}
