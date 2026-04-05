import { Args, Mutation, Resolver } from '@nestjs/graphql'
import { Auth } from '../auth/decorator/auth.decorator'
import { CreatePaymentInput } from './inputs/create/create.input'
import { PaymentService } from './payment.service'

@Resolver()
export class PaymentResolver {
	constructor(private readonly paymentService: PaymentService) {}

	@Auth()
	@Mutation(() => String, { name: 'createPayment' })
	async createPayment(@Args('input') input: CreatePaymentInput) {
		return this.paymentService.createPayment(input)
	}
}
