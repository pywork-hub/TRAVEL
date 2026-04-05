import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import type { Response } from 'express'
import { IS_PRODUCTION } from 'src/base/global/global.base'
import { Cookie } from 'src/enums/cookie/cookie.enum'
import { AUTH_ERROR } from 'src/errors/auth/auth.error'
import type { IRequest } from 'src/shared/interfaces/context/context.interface'
import { CURRENT_USER_SELECT } from '../user/selects/current-user/current-user.select'
import { UserService } from '../user/user.service'

@Injectable()
export class AuthService {
	constructor(
		private readonly jwtService: JwtService,
		private readonly userService: UserService
	) {}

	async logout(response: Response) {
		await this.removeToken(response, Cookie.ACCESS_TOKEN)
		await this.removeToken(response, Cookie.REFRESH_TOKEN)
	}

	async checkAccessToken(
		accessToken: string,
		refreshToken: string,
		request: IRequest,
		response: Response
	) {
		let id: number

		try {
			const accessResult = await this.jwtService.verifyAsync(accessToken, {
				secret: process.env.ACCESS_TOKEN_JWT_SECRET,
			})

			id = accessResult.id
		} catch {
			return this.generateAccessToken(refreshToken, request, response)
		}

		const user = await this.userService.byId(id, CURRENT_USER_SELECT)

		if (!user) {
			await this.logout(response)
			console.log('CHECK ACCESS TOKEN LOGOUT')
			return AUTH_ERROR.UNAUTHORIZED()
		}

		request.user = user
	}

	async issueTokens(id: number, response: Response, is_remember?: boolean) {
		const jwtData = { id }

		const accessToken = await this.jwtService.signAsync(jwtData, {
			expiresIn: `${process.env.ACCESS_TOKEN_EXPIRE_MINUTES}M` as any,
			secret: process.env.ACCESS_TOKEN_JWT_SECRET,
		})

		const refreshToken = await this.jwtService.signAsync(jwtData, {
			expiresIn: is_remember
				? (`${process.env.REFRESH_TOKEN_EXPIRE_DAYS}D` as any)
				: (`${process.env.ACCESS_TOKEN_EXPIRE_MINUTES}M` as any),
			secret: process.env.REFRESH_TOKEN_JWT_SECRET,
		})

		await this.setToken(response, accessToken, Cookie.ACCESS_TOKEN)
		await this.setToken(
			response,
			refreshToken,
			Cookie.REFRESH_TOKEN,
			is_remember
		)
	}

	async issueAccessToken(id: number, response: Response) {
		const jwtData = { id }

		const accessToken = await this.jwtService.signAsync(jwtData, {
			expiresIn: `${process.env.ACCESS_TOKEN_EXPIRE_MINUTES}M` as any,
			secret: process.env.ACCESS_TOKEN_JWT_SECRET,
		})

		await this.setToken(response, accessToken, Cookie.ACCESS_TOKEN)
	}

	async generateAccessToken(
		refreshToken: string,
		request: IRequest,
		response: Response
	) {
		try {
			const refreshResult = await this.jwtService.verifyAsync(refreshToken, {
				secret: process.env.REFRESH_TOKEN_JWT_SECRET,
			})

			const user = await this.userService.byId(
				refreshResult.id,
				CURRENT_USER_SELECT
			)

			if (!user) {
				return AUTH_ERROR.UNAUTHORIZED()
			}

			request.user = user

			await this.issueAccessToken(user.id, response)
		} catch (error) {
			await this.logout(response)

			return AUTH_ERROR.UNAUTHORIZED()
		}
	}

	async removeToken(response: Response, type: Cookie) {
		response.clearCookie(type, {
			httpOnly: true,
			domain: process.env.DOMAIN,
			secure: IS_PRODUCTION,
			path: '/',
			sameSite: 'lax',
		})
	}

	async setToken(
		response: Response,
		token: string,
		type: Cookie,
		is_remember?: boolean
	) {
		const options: any = {
			httpOnly: true,
			domain: process.env.DOMAIN,
			secure: IS_PRODUCTION,
			path: '/',
			sameSite: 'lax',
		}

		if (type === Cookie.ACCESS_TOKEN) {
			const expires = new Date()
			expires.setTime(
				expires.getTime() +
					Number(process.env.ACCESS_TOKEN_EXPIRE_MINUTES) * 60 * 1000
			)
			options.expires = expires
		} else if (type === Cookie.REFRESH_TOKEN && is_remember) {
			const expires = new Date()
			expires.setDate(
				expires.getDate() + Number(process.env.REFRESH_TOKEN_EXPIRE_DAYS)
			)
			options.expires = expires
		}

		response.cookie(type, token, options)
	}
}
