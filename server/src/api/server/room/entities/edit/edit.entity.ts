import { Field, Int, ObjectType } from '@nestjs/graphql'
import { File } from 'src/api/directus/entities/file/file.entity'
import { EditBed } from 'src/api/server/bed/entities/edit/edit.entity'

@ObjectType()
export class EditRoom {
	@Field(() => Int)
	id: number

	@Field(() => String)
	name: string

	@Field(() => [File])
	old_files: File[]

	@Field(() => String)
	guests_count: string

	@Field(() => String)
	rooms_count: string

	@Field(() => String)
	extra_beds_count: string

	@Field(() => String)
	area: string

	@Field(() => [EditBed])
	beds: EditBed[]

	@Field(() => [String])
	features: string[]
}
