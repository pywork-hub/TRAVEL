import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql'
import { Auth } from '../auth/decorator/auth.decorator'
import { CurrentUser as Me } from '../user/decorator/current-user.decorator'
import { EditProperty } from './entities/edit/edit-property.entity'
import { PropertyForEdit } from './entities/for-edit/for-edit.entity'
import { Price } from './entities/price/price.entity'
import { EditPropertyInput } from './inputs/edit/edit.input'
import { UpdatePriceInput } from './inputs/update/price/price.input'
import { PropertyService } from './property.service'

@Resolver()
export class PropertyResolver {
	constructor(private readonly propertyService: PropertyService) {}

	@Auth()
	@Mutation(() => [Price], { name: 'updatePrices' })
	async updatePrices(
		@Args('input', { type: () => [UpdatePriceInput] })
		input: UpdatePriceInput[]
	) {
		return this.propertyService.updatePrices(input)
	}

	@Auth()
	@Query(() => PropertyForEdit, { name: 'propertyForEdit' })
	async getPropertyForEdit(
		@Me('id') userId: number,
		@Args('propertyId', { nullable: true }) propertyId?: number
	) {
		return this.propertyService.getPropertyForEdit(userId, propertyId)
	}

	@Auth()
	@Mutation(() => EditProperty, { name: 'editProperty' })
	async editProperty(
		@Me('id') userId: number,
		@Args('input') input: EditPropertyInput
	) {
		return this.propertyService.editProperty(userId, input)
	}

	@Auth()
	@Mutation(() => Boolean, { name: 'deleteProperty' })
	async deleteProperty(
		@Args('propertyId', { type: () => Int }) propertyId: number
	) {
		return this.propertyService.deleteProperty(propertyId)
	}

	@Auth()
	@Mutation(() => Int, { name: 'toggleFavoriteProperty' })
	async toggleFavorite(
		@Me('id') userId: number,
		@Args('propertyId', { type: () => Int }) propertyId: number
	) {
		return this.propertyService.toggleFavorite(userId, propertyId)
	}

	@Auth()
	@Mutation(() => Int, { name: 'submitOrder' })
	async submitOrder(
		@Me('id') userId: number,
		@Args('propertyId', { type: () => Int }) propertyId: number
	) {
		return this.propertyService.toggleFavorite(userId, propertyId)
	}
}
