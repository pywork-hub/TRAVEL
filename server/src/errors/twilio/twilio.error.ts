import { BadRequestException } from '@nestjs/common'

export const TWILIO_ERRORS = {
	VERIFY: () => {
		throw new BadRequestException(
			'Не удалось отправить код верификации. Пожалуйста, попробуйте позже.'
		)
	},
	CONFIRM: () => {
		throw new BadRequestException(
			'Не удалось пройти верификацию. Пожалуйста, попробуйте позже.'
		)
	},
}
