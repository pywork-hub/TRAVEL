import { Resolver } from '@nestjs/graphql'
import { TelegramService } from './telegram.service'

@Resolver()
export class TelegramResolver {
	constructor(private readonly telegramService: TelegramService) {}
}
