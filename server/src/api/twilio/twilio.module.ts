import { Module } from '@nestjs/common'
import { TwilioResolver } from './twilio.resolver'
import { TwilioService } from './twilio.service'

@Module({
	providers: [TwilioResolver, TwilioService],
})
export class TwilioModule {}
