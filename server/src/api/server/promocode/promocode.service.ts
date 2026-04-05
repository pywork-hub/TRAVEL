import { Injectable } from '@nestjs/common'
import { PROMOCODE_ERROR } from 'src/errors/promocode/promocode.error'
import { PrismaService } from 'src/prisma/prisma.service'
import type { ApplyPromocodeInput } from './inputs/promocode/promocode.input'
import { PROMOCODE_SELECT } from './selects/promocode/promocode.select'

@Injectable()
export class PromocodeService {
	constructor(private readonly prisma: PrismaService) {}

	async applyPromocode(input: ApplyPromocodeInput) {
		const promocode = await this.prisma.promocodes.findUnique({
			where: {
				code: input.code,
			},
			select: PROMOCODE_SELECT,
		})

		if (!promocode) {
			return PROMOCODE_ERROR.NOT_FOUND()
		}

		return {
			isFixed: !!promocode.fixed_amount,
			value: promocode.percent || promocode.fixed_amount || 0,
		}
	}
}
