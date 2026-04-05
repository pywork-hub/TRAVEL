import { Module } from '@nestjs/common'
import { HostingService } from '../hosting/hosting.service'
import { PromocodeService } from '../promocode/promocode.service'
import { PropertyService } from '../property/property.service'
import { PaymentController } from './payment.controller'
import { PaymentResolver } from './payment.resolver'
import { PaymentService } from './payment.service'

@Module({
	controllers: [PaymentController],
	providers: [
		PaymentResolver,
		PaymentService,
		PromocodeService,
		PropertyService,
		HostingService,
	],
})
export class PaymentModule {}
