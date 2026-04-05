import { Field, ObjectType } from '@nestjs/graphql'
import { SelectItem } from 'src/entities/select/select.entity'
import { EditProperty } from '../edit/edit-property.entity'

@ObjectType()
export class PropertyForEdit {
	@Field(() => EditProperty, { nullable: true })
	property?: EditProperty

	@Field(() => [SelectItem])
	categories: SelectItem[]

	@Field(() => [SelectItem])
	directions: SelectItem[]

	@Field(() => [SelectItem])
	property_features: SelectItem[]

	@Field(() => [SelectItem])
	room_features: SelectItem[]

	@Field(() => [SelectItem])
	beds: SelectItem[]
}
