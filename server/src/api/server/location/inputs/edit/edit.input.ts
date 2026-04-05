import { Field, InputType, Int } from '@nestjs/graphql'
import { IsInt, IsOptional, IsString } from 'class-validator'

@InputType()
export class EditLocationInput {
	@Field(() => Int, { nullable: true })
	@IsOptional()
	@IsInt()
	id?: number

	@Field(() => String)
	@IsString()
	lat: string

	@Field(() => String)
	@IsString()
	lng: string

	@Field(() => String)
	@IsString()
	country: string

	@Field(() => String)
	@IsString()
	city: string

	@Field(() => String)
	@IsString()
	full_address: string
}
