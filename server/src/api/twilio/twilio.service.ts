import { Injectable } from '@nestjs/common'
import { TwilioStatus } from 'src/enums/twilio-status/twilio-status.enum'
import { TWILIO_ERRORS } from 'src/errors/twilio/twilio.error'
import { USER_ERROR } from 'src/errors/user/user.error'
import { PrismaService } from 'src/prisma/prisma.service'
import { formatPhone } from 'src/utils/formats/phone/format-phone.util'
import { Twilio } from 'twilio'
import type { TwilioConfirmInput } from './inputs/confirm/confirm.input'
import type { TwilioVerifyInput } from './inputs/verify/verify.input'

@Injectable()
export class TwilioService {
	private twilioClient: Twilio

	constructor(private readonly prisma: PrismaService) {
		this.twilioClient = new Twilio(
			process.env.TWILIO_SID,
			process.env.TWILIO_TOKEN
		)
	}

	async verify(input: TwilioVerifyInput) {
		const { phone, is_exist, is_unique } = input

		if (is_exist) {
			const user = await this.prisma.users.findUnique({
				where: { phone },
			})

			if (!user) {
				return USER_ERROR.NOT_FOUND()
			}
		}

		if (is_unique) {
			const user = await this.prisma.users.findUnique({
				where: { phone },
			})

			if (user) {
				return USER_ERROR.ALREADY_EXIST()
			}
		}

		try {
			const data = await this.twilioClient.verify.v2
				.services(process.env.TWILIO_SERVICE_SID as string)
				.verifications.create({
					channel: 'sms',
					to: `+${formatPhone(phone)}`,
				})

			if (data.status !== TwilioStatus.APPROVED) {
				return TWILIO_ERRORS.VERIFY()
			}

			return TwilioStatus.APPROVED
		} catch (error) {
			console.log(error)
			return TWILIO_ERRORS.VERIFY()
		}
	}

	async confirm(input: TwilioConfirmInput) {
		const { phone, code } = input

		try {
			const data = await this.twilioClient.verify.v2
				.services(process.env.TWILIO_SERVICE_SID as string)
				.verificationChecks.create({
					to: `+${formatPhone(phone)}`,
					code,
				})

			if (data.status !== TwilioStatus.APPROVED) {
				return TWILIO_ERRORS.VERIFY()
			}

			return TwilioStatus.APPROVED
		} catch (error) {
			console.log(error)
			return TWILIO_ERRORS.VERIFY()
		}
	}
}
