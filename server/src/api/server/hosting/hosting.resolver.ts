import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import { HostingService } from './hosting.service'

@Resolver()
export class HostingResolver {
	constructor(private readonly hostingService: HostingService) {}

	@Query(() => String, { name: 'getDomains' })
	async getDomains() {
		return this.hostingService.getDomains()
	}

	@Mutation(() => String, { name: 'createSubdomain' })
	async createSubdomain() {
		return this.hostingService.createSubdomain('subdomain')
	}

	@Mutation(() => String, { name: 'deleteSubdomain' })
	async deleteSubdomain(@Args('id') id: string) {
		return this.hostingService.deleteSubdomain(id)
	}
}
