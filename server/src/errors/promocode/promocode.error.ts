import { NotFoundException } from '@nestjs/common'

export const PROMOCODE_ERROR = {
	NOT_FOUND: () => {
		throw new NotFoundException('Промокод не найден.')
	},
}
