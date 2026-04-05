import { Module } from '@nestjs/common'
import { MailerService } from 'src/api/mailer/mailer.service'
import { TwilioService } from 'src/api/twilio/twilio.service'
import { JwtAuthResolver } from './jwt-auth.resolver'
import { JwtAuthService } from './jwt-auth.service'

@Module({
	providers: [JwtAuthResolver, JwtAuthService, MailerService, TwilioService],
})
export class JwtAuthModule {}
