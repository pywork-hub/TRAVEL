import { Args, Context, Mutation, Resolver } from '@nestjs/graphql'
import type { IContext } from 'src/shared/interfaces/context/context.interface'
import { CurrentUser } from '../../user/entities/current-user/current-user.entity'
import { JwtLoginInput } from './inputs/login/login.input'
import { JwtRegisterInput } from './inputs/register/register.input'
import { JwtResetInput } from './inputs/reset/reset.input'
import { JwtAuthService } from './jwt-auth.service'

@Resolver()
export class JwtAuthResolver {
	constructor(private readonly authService: JwtAuthService) {}

	@Mutation(() => CurrentUser, { name: 'jwtRegister' })
	async register(
		@Context() { res }: IContext,
		@Args('input') input: JwtRegisterInput
	) {
		return this.authService.register(input, res)
	}

	@Mutation(() => CurrentUser, { name: 'jwtLogin' })
	async login(
		@Context() { res }: IContext,
		@Args('input') input: JwtLoginInput
	) {
		return this.authService.login(input, res)
	}

	@Mutation(() => Boolean, { name: 'jwtReset' })
	async reset(@Args('input') input: JwtResetInput) {
		return this.authService.reset(input)
	}
}
