import { BadRequestException, NotFoundException } from '@nestjs/common'

export const PROPERTY_ERROR = {
	NOT_FOUND: () => {
		throw new NotFoundException('Объект не найден.')
	},
	FAVORITE: () => {
		throw new BadRequestException(
			'Не удалось изменить состояние избранного. Пожалуйста, попробуйте позже.'
		)
	},
	FAVORITE_LIMIT: () => {
		throw new BadRequestException(
			'Нельзя добавить более 50 объектов в избранное.'
		)
	},
}
