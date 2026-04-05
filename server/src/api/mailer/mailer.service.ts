import { MailerService as NestMailerService } from '@nestjs-modules/mailer'
import { Injectable } from '@nestjs/common'
import { MAILER_ERROR } from 'src/errors/mailer/mailer.error'
import { USER_ERROR } from 'src/errors/user/user.error'
import { PrismaService } from 'src/prisma/prisma.service'
import type { MailerConfirmInput } from './inputs/confirm/confirm.input'
import type { MailerVerifyInput } from './inputs/verify/verify.input'

@Injectable()
export class MailerService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly mailerService: NestMailerService
	) {}

	async verify(input: MailerVerifyInput) {
		const { email, is_exist, is_unique } = input

		if (is_exist) {
			const user = await this.prisma.users.findUnique({
				where: { email },
			})

			if (!user) {
				return USER_ERROR.NOT_FOUND()
			}
		}

		if (is_unique) {
			const user = await this.prisma.users.findUnique({
				where: { email },
			})

			if (user) {
				return USER_ERROR.ALREADY_EXIST()
			}
		}

		const existing = await this.prisma.verifications.findUnique({
			where: { email },
		})

		if (existing && new Date() < existing.expires_at) {
			return MAILER_ERROR.ALREADY_SENT()
		}

		const code = this.generateCode()
		const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

		try {
			await this.prisma.$transaction(async (tx) => {
				await tx.verifications.upsert({
					where: { email },
					update: { code, expires_at: expiresAt },
					create: { email, code, expires_at: expiresAt },
				})

				await this.mailerService.sendMail({
					to: email,
					subject: 'Код подтверждения | Abh.Travel',
					template: 'verification-code',
					context: {
						code,
						year: new Date().getFullYear(),
					},
				})
			})
		} catch (error) {
			console.error('Mailer transaction error:', error)

			return MAILER_ERROR.SEND()
		}

		return true
	}

	async confirm(input: MailerConfirmInput) {
		const { email, code } = input

		const record = await this.prisma.verifications.findUnique({
			where: { email },
		})

		if (!record) {
			return MAILER_ERROR.NOT_FOUND()
		}

		if (record.code !== code) {
			return MAILER_ERROR.INVALID_CODE()
		}

		if (new Date() > record.expires_at) {
			await this.prisma.verifications.delete({ where: { email } })

			return MAILER_ERROR.EXPIRED()
		}

		await this.prisma.verifications.delete({ where: { email } })

		return true
	}

	private generateCode() {
		return Math.floor(100000 + Math.random() * 900000).toString()
	}
}
