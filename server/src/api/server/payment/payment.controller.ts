import { Body, Controller, HttpCode, Post } from '@nestjs/common'
import { PaymentService } from './payment.service'

@Controller('payment')
export class PaymentController {
	constructor(private readonly paymentService: PaymentService) {}

	@HttpCode(200)
	@Post('status')
	async getPaymentStatus(@Body() input: any) {
		return this.paymentService.checkYookassaStatus(input)
	}
}
