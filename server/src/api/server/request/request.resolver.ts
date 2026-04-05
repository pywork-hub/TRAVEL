import { Args, Int, Mutation, Resolver } from '@nestjs/graphql'
import type { ICurrentUser } from 'src/shared/interfaces/user/user.interface'
import { Auth } from '../auth/decorator/auth.decorator'
import { CurrentUser } from '../user/decorator/current-user.decorator'
import { ChangeRequestStatusInput } from './input/change-status/change-status-request.input'
import { LeaveRequestInput } from './input/leave-request/leave-request.input'
import { LeaveWebsiteRequestInput } from './input/leave-website-request/leave-website-request.input'
import { RequestService } from './request.service'

@Resolver()
export class RequestResolver {
	constructor(private readonly requestService: RequestService) {}

	@Auth()
	@Mutation(() => Int, { name: 'changeRequestStatus' })
	async changeRequestStatus(@Args('input') input: ChangeRequestStatusInput) {
		return this.requestService.changeRequestStatus(input)
	}

	@Auth()
	@Mutation(() => Boolean, { name: 'leaveRequest' })
	async leaveRequest(
		@CurrentUser() user: ICurrentUser,
		@Args('input') input: LeaveRequestInput
	) {
		return this.requestService.leaveRequest(user, input)
	}

	@Mutation(() => Boolean, { name: 'leaveWebsiteRequest' })
	async leaveWebsiteRequest(@Args('input') input: LeaveWebsiteRequestInput) {
		return this.requestService.leaveWebsiteRequest(input)
	}
}
