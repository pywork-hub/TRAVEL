import { Args, Mutation, Resolver } from '@nestjs/graphql'
import { MailerConfirmInput } from './inputs/confirm/confirm.input'
import { MailerVerifyInput } from './inputs/verify/verify.input'
import { MailerService } from './mailer.service'

@Resolver()
export class MailerResolver {
	constructor(private readonly mailerService: MailerService) {}

	@Mutation(() => Boolean, { name: 'mailerVerify' })
	async verify(@Args('input') input: MailerVerifyInput) {
		return this.mailerService.verify(input)
	}

	@Mutation(() => Boolean, { name: 'mailerConfirm' })
	async confirm(@Args('input') input: MailerConfirmInput) {
		return this.mailerService.confirm(input)
	}
}
