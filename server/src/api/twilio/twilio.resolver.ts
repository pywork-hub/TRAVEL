import { Args, Mutation, Resolver } from '@nestjs/graphql'
import { TwilioStatus } from 'src/enums/twilio-status/twilio-status.enum'
import { TwilioConfirmInput } from './inputs/confirm/confirm.input'
import { TwilioVerifyInput } from './inputs/verify/verify.input'
import { TwilioService } from './twilio.service'

@Resolver()
export class TwilioResolver {
	constructor(private readonly twilioService: TwilioService) {}

	@Mutation(() => TwilioStatus, { name: 'twilioVerify' })
	async verify(@Args('input') input: TwilioVerifyInput) {
		return this.twilioService.verify(input)
	}

	@Mutation(() => TwilioStatus, { name: 'twilioConfirm' })
	async confirm(@Args('input') input: TwilioConfirmInput) {
		return this.twilioService.confirm(input)
	}
}
