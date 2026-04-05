import { NotFoundException } from '@nestjs/common'

export const PAYMENT_ERROR = {
	CREATE: () => {
		throw new NotFoundException(
			'Произошла ошибка при создании платежа. Пожалуйста, попробуйте позже.'
		)
	},
}
