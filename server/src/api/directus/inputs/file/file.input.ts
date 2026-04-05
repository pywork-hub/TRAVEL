import { Field, InputType } from '@nestjs/graphql'
import { IsString } from 'class-validator'

@InputType()
export class FileInput {
	@Field(() => String)
	@IsString()
	id: string

	@Field(() => String)
	@IsString()
	filename_disk: string
}
