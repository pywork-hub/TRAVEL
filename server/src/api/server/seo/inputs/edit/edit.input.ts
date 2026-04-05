import { Field, InputType, Int } from '@nestjs/graphql'
import { IsInt, IsOptional, IsString } from 'class-validator'

@InputType()
export class EditSeoInput {
	@Field(() => Int, { nullable: true })
	@IsOptional()
	@IsInt()
	id?: number

	@Field(() => String)
	@IsString()
	title: string

	@Field(() => String)
	@IsString()
	description: string
}
