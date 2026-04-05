import { Args, Mutation, Resolver } from '@nestjs/graphql'
import { Auth } from '../auth/decorator/auth.decorator'
import { Promocode } from './entities/promocode/promocode.entity'
import { ApplyPromocodeInput } from './inputs/promocode/promocode.input'
import { PromocodeService } from './promocode.service'

@Resolver()
export class PromocodeResolver {
	constructor(private readonly promocodeService: PromocodeService) {}

	@Auth()
	@Mutation(() => Promocode, { name: 'applyPromocode' })
	async applyPromocode(@Args('input') input: ApplyPromocodeInput) {
		return this.promocodeService.applyPromocode(input)
	}
}
