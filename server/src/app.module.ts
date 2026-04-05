import { ApolloDriver } from '@nestjs/apollo'
import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { GraphQLModule } from '@nestjs/graphql'
import { DirectusModule } from './api/directus/directus.module'
import { MailerModule } from './api/mailer/mailer.module'
import { AuthModule } from './api/server/auth/auth.module'
import { HostingModule } from './api/server/hosting/hosting.module'
import { PaymentModule } from './api/server/payment/payment.module'
import { PromocodeModule } from './api/server/promocode/promocode.module'
import { PropertyModule } from './api/server/property/property.module'
import { RequestModule } from './api/server/request/request.module'
import { ReviewModule } from './api/server/review/review.module'
import { UserModule } from './api/server/user/user.module'
import { ViewModule } from './api/server/view/view.module'
import { TelegramModule } from './api/telegram/telegram.module'
import { TwilioModule } from './api/twilio/twilio.module'
import { getGraphQLConfig } from './config/graphql.config'
import { GlobalModule } from './global.module'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
		}),
		GraphQLModule.forRootAsync({
			driver: ApolloDriver,
			useFactory: getGraphQLConfig,
		}),
		GlobalModule,
		UserModule,
		AuthModule,
		TwilioModule,
		MailerModule,
		PropertyModule,
		TelegramModule,
		ReviewModule,
		RequestModule,
		PaymentModule,
		PromocodeModule,
		DirectusModule,
		ViewModule,
		HostingModule,
	],
})
export class AppModule {}
