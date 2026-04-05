import { Injectable } from '@nestjs/common'
import { InjectBot } from 'nestjs-telegraf'
import { Telegraf } from 'telegraf'

@Injectable()
export class TelegramService {
	constructor(@InjectBot() private readonly bot: Telegraf) {}

	async sendMessage(message: string) {
		try {
			await this.bot.telegram.sendMessage(process.env.TELEGRAM_ID!, message, {
				parse_mode: 'HTML',
			})

			return true
		} catch {
			return false
		}
	}
}
