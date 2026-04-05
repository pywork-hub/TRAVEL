import { Field, InputType, Int } from '@nestjs/graphql'
import { Type } from 'class-transformer'
import {
	IsArray,
	IsDate,
	IsInt,
	IsOptional,
	IsString,
	ValidateNested,
} from 'class-validator'
import { GraphQLUpload, type FileUpload } from 'graphql-upload-ts'
import { FileInput } from 'src/api/directus/inputs/file/file.input'
import { EditAccordionInput } from 'src/api/server/accordion/inputs/create.input'
import { EditLocationInput } from 'src/api/server/location/inputs/edit/edit.input'
import { EditRoomInput } from 'src/api/server/room/inputs/edit/edit.input'
import { EditSeoInput } from 'src/api/server/seo/inputs/edit/edit.input'

@InputType()
export class EditPropertyInput {
	@Field(() => Int, { nullable: true })
	@IsOptional()
	@IsInt()
	id?: number

	@Field(() => String)
	@IsString()
	name: string

	@Field(() => String)
	@IsString()
	description: string

	@Field(() => Date)
	@Type(() => Date)
	@IsDate()
	arrival: Date

	@Field(() => Date)
	@Type(() => Date)
	@IsDate()
	departure: Date

	@Field(() => String)
	@IsString()
	accept_children: string

	@Field(() => String)
	@IsString()
	accept_animals: string

	@Field(() => String)
	@IsString()
	accept_smoking: string

	@Field(() => String)
	@IsString()
	prepayment: string

	@Field(() => String)
	@IsString()
	cancellation_policy: string

	@Field(() => EditLocationInput)
	@ValidateNested()
	@Type(() => EditLocationInput)
	location: EditLocationInput

	@Field(() => FileInput, { nullable: true })
	@IsOptional()
	old_poster?: FileInput

	@Field(() => GraphQLUpload, { nullable: true })
	@IsOptional()
	new_poster?: FileUpload

	@Field(() => FileInput, { nullable: true })
	@IsOptional()
	old_banner?: FileInput

	@Field(() => GraphQLUpload, { nullable: true })
	@IsOptional()
	new_banner?: FileUpload

	@Field(() => [FileInput], { nullable: true })
	@IsOptional()
	old_files?: FileInput[]

	@Field(() => [GraphQLUpload], { nullable: true })
	@IsOptional()
	new_files?: FileUpload[]

	@Field(() => String)
	@IsString()
	category: string

	@Field(() => String)
	@IsString()
	direction: string

	@Field(() => [EditRoomInput])
	@IsArray()
	rooms: EditRoomInput[]

	@Field(() => [String])
	@IsArray()
	@IsString({ each: true })
	features: string[]

	@Field(() => [EditAccordionInput])
	@ValidateNested({ each: true })
	@Type(() => EditAccordionInput)
	accordions: EditAccordionInput[]

	@Field(() => EditSeoInput)
	@ValidateNested()
	@Type(() => EditSeoInput)
	seo: EditSeoInput
}
