import {
	type CanActivate,
	type ExecutionContext,
	Injectable,
} from '@nestjs/common'
import { GqlExecutionContext } from '@nestjs/graphql'
import { Cookie } from 'src/enums/cookie/cookie.enum'
import { AUTH_ERROR } from 'src/errors/auth/auth.error'
import { AuthService } from '../auth.service'

@Injectable()
export class AuthGuard implements CanActivate {
	constructor(private readonly authService: AuthService) {}

	async canActivate(context: ExecutionContext) {
		const ctx = GqlExecutionContext.create(context)
		const request = ctx.getContext().req
		const response = ctx.getContext().res

		const cookiesRefreshToken = request.cookies[Cookie.REFRESH_TOKEN]

		if (!cookiesRefreshToken) {
			console.log('AUTH GUARD LOGOUT')
			await this.authService.logout(response)

			return AUTH_ERROR.NOT_ENOUGH_RIGHTS()
		}

		const cookiesAccessToken = request.cookies[Cookie.ACCESS_TOKEN]

		if (!cookiesAccessToken) {
			await this.authService.generateAccessToken(
				cookiesRefreshToken,
				request,
				response
			)
			return true
		}

		await this.authService.checkAccessToken(
			cookiesAccessToken,
			cookiesRefreshToken,
			request,
			response
		)

		return true
	}
}
