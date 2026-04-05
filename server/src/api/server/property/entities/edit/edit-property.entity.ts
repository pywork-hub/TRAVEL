import { Field, Int, ObjectType } from '@nestjs/graphql'
import { File } from 'src/api/directus/entities/file/file.entity'
import { EditAccordion } from 'src/api/server/accordion/entities/edit.entity'
import { EditLocation } from 'src/api/server/location/entities/edit/edit.entity'
import { EditRoom } from 'src/api/server/room/entities/edit/edit.entity'
import { EditSeo } from 'src/api/server/seo/entities/edit/edit.entity'

@ObjectType()
export class EditProperty {
	@Field(() => Int)
	id: number

	@Field(() => String)
	name: string

	@Field(() => String)
	description: string

	@Field(() => Date)
	arrival: Date

	@Field(() => Date)
	departure: Date

	@Field(() => String)
	accept_children: string

	@Field(() => String)
	accept_animals: string

	@Field(() => String)
	accept_smoking: string

	@Field(() => String, { nullable: true })
	prepayment?: string

	@Field(() => String, { nullable: true })
	cancellation_policy?: string

	@Field(() => EditLocation)
	location: EditLocation

	@Field(() => File)
	old_poster: File

	@Field(() => File)
	old_banner: File

	@Field(() => [File])
	old_files: File[]

	@Field(() => String)
	category: string

	@Field(() => String)
	direction: string

	@Field(() => [EditRoom])
	rooms: EditRoom[]

	@Field(() => [String])
	features: string[]

	@Field(() => [EditAccordion])
	accordions: EditAccordion[]

	@Field(() => EditSeo)
	seo: EditSeo
}
