import { Global, Module } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { DirectusService } from './api/directus/directus.service'
import { AuthService } from './api/server/auth/auth.service'
import { UserService } from './api/server/user/user.service'
import { TelegramService } from './api/telegram/telegram.service'
import { PrismaService } from './prisma/prisma.service'

@Global()
@Module({
	providers: [
		PrismaService,
		JwtService,
		AuthService,
		UserService,
		TelegramService,
		DirectusService,
	],
	exports: [
		PrismaService,
		JwtService,
		AuthService,
		UserService,
		TelegramService,
		DirectusService,
	],
})
export class GlobalModule {}
