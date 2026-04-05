import { Args, Mutation, Query, Resolver } from '@nestjs/graphql'
import type { ICurrentUser } from 'src/shared/interfaces/user/user.interface'
import { formatCurrentUser } from 'src/utils/formats/user/format-current-user.util'
import { Auth } from '../auth/decorator/auth.decorator'
import { CurrentUser as Me } from './decorator/current-user.decorator'
import { CurrentUser } from './entities/current-user/current-user.entity'
import { EditUser } from './entities/edit-user/edit-user.entity'
import { EditProfileInput } from './inputs/edit-profile/edit-profile.input'
import { LeaveComplaintInput } from './inputs/leave-complaint/leave-complaint.input'
import { EDIT_USER_SELECT } from './selects/edit-user/edit-user.select'
import { UserService } from './user.service'

@Resolver()
export class UserResolver {
	constructor(private readonly userService: UserService) {}

	@Auth()
	@Query(() => CurrentUser, { name: 'currentUser' })
	async getCurrentUser(@Me() user: ICurrentUser) {
		return formatCurrentUser(user)
	}

	@Auth()
	@Query(() => EditUser, { name: 'editUser' })
	async getEditUser(@Me('id') userId: number) {
		return formatCurrentUser(
			await this.userService.byId(userId, EDIT_USER_SELECT)
		)
	}

	@Auth()
	@Mutation(() => Boolean, { name: 'leaveComplaint' })
	async leaveComplaint(
		@Me() user: ICurrentUser,
		@Args('input') input: LeaveComplaintInput
	) {
		return this.userService.leaveComplaint(user, input)
	}

	@Auth()
	@Mutation(() => EditUser, { name: 'editProfile' })
	async editProfile(
		@Me('id') userId: number,
		@Args('input') input: EditProfileInput
	) {
		return this.userService.editProfile(userId, input)
	}
}
