import { BadRequestException, NotFoundException } from '@nestjs/common'

export const REQUEST_ERROR = {
	NOT_FOUND_ROOM: () => {
		throw new NotFoundException('Указанный номер не найден.')
	},
	INVALID_GUESTS_COUNT: () => {
		throw new BadRequestException('Некорректное количество гостей.')
	},
	ALREADY_SENT: () => {
		throw new BadRequestException('Вы уже отправили заявку на этот номер.')
	},
	OWN_PROPERTY: () => {
		throw new BadRequestException(
			'Вы не можете отправить заявку на свой объект.'
		)
	},
	FAILED: () => {
		throw new BadRequestException(
			'Не удалось отправить заявку. Пожалуйста, попробуйте позже.'
		)
	},
	STATUS: () => {
		throw new BadRequestException(
			'Не удалось изменить статус заявки. Пожалуйста, попробуйте позже.'
		)
	},
}
