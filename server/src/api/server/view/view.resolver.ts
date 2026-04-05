import { Args, Mutation, Resolver } from '@nestjs/graphql'
import { CreateViewInput } from './inputs/create/create.input'
import { ViewService } from './view.service'

@Resolver()
export class ViewResolver {
	constructor(private readonly viewService: ViewService) {}

	@Mutation(() => Boolean, { name: 'createView' })
	async createView(@Args('data') input: CreateViewInput) {
		return this.viewService.createView(input)
	}
}
