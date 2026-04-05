import { Injectable } from '@nestjs/common'
import type { Prisma } from '@prisma/client'
import { DirectusService } from 'src/api/directus/directus.service'
import { TelegramService } from 'src/api/telegram/telegram.service'
import { USER_ERROR } from 'src/errors/user/user.error'
import { PrismaService } from 'src/prisma/prisma.service'
import type { ICurrentUser } from 'src/shared/interfaces/user/user.interface'
import { formatCurrentUser } from 'src/utils/formats/user/format-current-user.util'
import type { EditProfileInput } from './inputs/edit-profile/edit-profile.input'
import type { LeaveComplaintInput } from './inputs/leave-complaint/leave-complaint.input'
import { EDIT_USER_SELECT } from './selects/edit-user/edit-user.select'

@Injectable()
export class UserService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly telegramService: TelegramService,
		private readonly directusService: DirectusService
	) {}

	async byId(id: number, select: Prisma.usersSelect) {
		return this.prisma.users.findUnique({
			where: {
				id,
			},
			select,
		})
	}

	async leaveComplaint(user: ICurrentUser, input: LeaveComplaintInput) {
		const message = `
<b>Новая жалоба</b>

<b>ID Пользователя:</b> ${user.id}
<b>Имя:</b> ${user.first_name}
<b>Фамилия:</b> ${user.last_name}
<b>Телефон:</b> ${user.email}
<b>Телефон:</b> ${user.phone}
<b>Жалоба:</b> ${input.comment}
		`

		const isSuccess = await this.telegramService.sendMessage(message)

		if (isSuccess) {
			return isSuccess
		} else {
			return USER_ERROR.COMPLAINT()
		}
	}

	async editProfile(userId: number, input: EditProfileInput) {
		try {
			let oldAvatarId: string | null = null
			let newAvatarId: string | null = null

			if (input.new_avatar) {
				const upload = await input.new_avatar
				newAvatarId = await this.directusService.uploadFile(
					upload,
					'bbb88f9e-d8bb-4c50-b47c-14d39c23e3b9'
				)
			}

			const updatedUser = await this.prisma.$transaction(async (prisma) => {
				const oldUser = await prisma.users.findUnique({
					where: { id: userId },
					select: { avatar: true },
				})

				oldAvatarId = oldUser?.avatar ?? null

				const data: any = {
					first_name: input.first_name,
					last_name: input.last_name,
					whatsapp: input.whatsapp,
					max: input.max,
					telegram: input.telegram,
					website: input.website,
				}

				if (newAvatarId) {
					data.avatar = newAvatarId
				}

				return prisma.users.update({
					where: { id: userId },
					data,
					select: EDIT_USER_SELECT,
				})
			})

			if (newAvatarId && oldAvatarId) {
				await this.directusService.deleteFile(oldAvatarId)
			}

			return formatCurrentUser(updatedUser)
		} catch (error) {
			console.log(error)
			return USER_ERROR.EDIT_PROFILE()
		}
	}
}
