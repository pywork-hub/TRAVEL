import { BadRequestException, UnauthorizedException } from '@nestjs/common'

export const AUTH_ERROR = {
	NOT_ENOUGH_RIGHTS: () => {
		throw new UnauthorizedException(
			'У вас недостаточно прав для выполнения этого действия.'
		)
	},
	UNAUTHORIZED: () => {
		throw new UnauthorizedException('Пожалуйста, выполните вход в систему.')
	},
	PASSWORD_MISMATCH: () => {
		throw new BadRequestException('Введённые пароли не совпадают.')
	},
	LOGOUT: () => {
		throw new BadRequestException(
			'Не удалось выполнить выход. Пожалуйста, попробуйте позже.'
		)
	},
	REGISTER: () => {
		throw new BadRequestException(
			'Не удалось завершить регистрацию. Пожалуйста, попробуйте позже.'
		)
	},
	LOGIN: () => {
		throw new BadRequestException(
			'Не удалось выполнить вход. Пожалуйста, попробуйте позже.'
		)
	},
	RESET: () => {
		throw new BadRequestException(
			'Не удалось сбросить пароль. Пожалуйста, попробуйте позже.'
		)
	},
}
