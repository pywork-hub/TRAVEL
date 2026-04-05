import { BadRequestException, NotFoundException } from '@nestjs/common'

export const REVIEW_ERROR = {
	NOT_FOUND: () => {
		throw new NotFoundException('Отзыв не найден.')
	},
	OWN_PROPERTY: () => {
		throw new BadRequestException(
			'Вы не можете оставить отзыв на собственный объект.'
		)
	},
	ALREADY_LEFT: () => {
		throw new BadRequestException('Вы уже оставляли отзыв для этого объекта.')
	},
	LEAVE: () => {
		throw new BadRequestException(
			'Не удалось оставить отзыв. Пожалуйста, попробуйте позже.'
		)
	},
	ANSWER: () => {
		throw new BadRequestException(
			'Не удалось ответить на отзыв. Пожалуйста, попробуйте позже.'
		)
	},
}
