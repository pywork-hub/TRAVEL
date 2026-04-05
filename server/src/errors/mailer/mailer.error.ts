import { BadRequestException, NotFoundException } from '@nestjs/common'

export const MAILER_ERROR = {
	SEND: () => {
		throw new BadRequestException(
			'Не удалось отправить письмо. Пожалуйста, попробуйте позже.'
		)
	},
	NOT_FOUND: () => {
		throw new NotFoundException('Код подтверждения не найден. Запросите новый.')
	},
	EXPIRED: () => {
		throw new BadRequestException(
			'Срок действия кода истёк. Пожалуйста, запросите новый код.'
		)
	},
	INVALID_CODE: () => {
		throw new BadRequestException('Неверный код подтверждения.')
	},
	ALREADY_SENT: () => {
		throw new BadRequestException(
			'Код уже был отправлен. Пожалуйста, попробуйте снова через 1 минуту.'
		)
	},
}
