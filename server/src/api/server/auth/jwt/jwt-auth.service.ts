import { Injectable } from '@nestjs/common'
import { hash, verify } from 'argon2'
import type { Response } from 'express'
import { MailerService } from 'src/api/mailer/mailer.service'
import { TwilioService } from 'src/api/twilio/twilio.service'
import { AUTH_ERROR } from 'src/errors/auth/auth.error'
import { USER_ERROR } from 'src/errors/user/user.error'
import { PrismaService } from 'src/prisma/prisma.service'
import { formatCurrentUser } from 'src/utils/formats/user/format-current-user.util'
import { CURRENT_USER_SELECT } from '../../user/selects/current-user/current-user.select'
import { AuthService } from '../auth.service'
import type { JwtLoginInput } from './inputs/login/login.input'
import type { JwtRegisterInput } from './inputs/register/register.input'
import type { JwtResetInput } from './inputs/reset/reset.input'

@Injectable()
export class JwtAuthService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly authService: AuthService,
		private readonly mailerService: MailerService,
		private readonly twilioService: TwilioService
	) {}

	async register(input: JwtRegisterInput, response: Response) {
		const {
			first_name,
			last_name,
			email,
			phone,
			password,
			confirm_password,
			email_code,
			phone_code,
			is_remember,
		} = input

		if (password !== confirm_password) {
			return AUTH_ERROR.PASSWORD_MISMATCH()
		}

		await this.mailerService.confirm({
			email,
			code: email_code,
		})

		await this.twilioService.confirm({
			phone,
			code: phone_code,
		})

		try {
			return await this.prisma.$transaction(async (prisma) => {
				const user = await prisma.users.create({
					data: {
						first_name,
						last_name,
						email,
						phone,
						password: await hash(password),
					},
					select: CURRENT_USER_SELECT,
				})

				await this.authService.issueTokens(user.id, response, is_remember)

				return formatCurrentUser(user)
			})
		} catch (error) {
			console.log(error)
			return AUTH_ERROR.REGISTER()
		}
	}

	async login(input: JwtLoginInput, response: Response) {
		const { email, phone, password, is_remember } = input

		const user = await this.prisma.users.findUnique({
			where: { email, phone },
			select: { password: true, ...CURRENT_USER_SELECT },
		})

		if (!user || !(await verify(user.password, password))) {
			return USER_ERROR.NOT_FOUND()
		}

		try {
			await this.authService.issueTokens(user.id, response, is_remember)

			return formatCurrentUser(user)
		} catch (error) {
			console.log(error)
			return AUTH_ERROR.LOGIN()
		}
	}

	async reset(input: JwtResetInput) {
		const { email, phone, new_password, confirm_new_password } = input

		if (new_password !== confirm_new_password) {
			return AUTH_ERROR.PASSWORD_MISMATCH()
		}

		try {
			await this.prisma.users.update({
				where: {
					phone,
					email,
				},
				data: {
					password: await hash(new_password),
				},
			})

			return true
		} catch (error) {
			console.log(error)
			return AUTH_ERROR.RESET()
		}
	}
}
