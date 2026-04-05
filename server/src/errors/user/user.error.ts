import { BadRequestException, NotFoundException } from '@nestjs/common'

export const USER_ERROR = {
	NOT_FOUND: () => {
		throw new NotFoundException('Пользователь не найден.')
	},
	ALREADY_EXIST: () => {
		throw new BadRequestException('Пользователь уже существует.')
	},
	COMPLAINT: () => {
		throw new BadRequestException(
			'Не удалось отправить жалобу. Пожалуйста, попробуйте позже.'
		)
	},
	EDIT_PROFILE: () => {
		throw new BadRequestException(
			'Не удалось обновить профиль. Пожалуйста, попробуйте позже.'
		)
	},
}
