import { Field, InputType, Int } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator'
import { GraphQLUpload, type FileUpload } from 'graphql-upload-ts'
import { FileInput } from 'src/api/directus/inputs/file/file.input'
import { EditBedInput } from 'src/api/server/bed/inputs/edit/edit.input'

@InputType()
export class EditRoomInput {
	@Field(() => Int, { nullable: true })
	@IsOptional()
	id?: number

	@Field(() => String)
	@IsString()
	name: string

	@Field(() => [FileInput], { nullable: true })
	@IsOptional()
	old_files?: FileInput[]

	@Field(() => [GraphQLUpload], { nullable: true })
	@IsOptional()
	new_files?: FileUpload[]

	@Field(() => String)
	@IsString()
	guests_count: string

	@Field(() => String)
	@IsString()
	rooms_count: string

	@Field(() => String)
	@IsString()
	extra_beds_count: string

	@Field(() => String)
	@IsString()
	area: string

	@Field(() => [EditBedInput])
	@ValidateNested({ each: true })
	@Type(() => EditBedInput)
	beds: EditBedInput[]

	@Field(() => [String])
	@IsArray()
	@IsString({ each: true })
	features: string[]
}
