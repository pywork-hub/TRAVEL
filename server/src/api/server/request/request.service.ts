import { Injectable } from '@nestjs/common'
import { REQUEST_ERROR } from 'src/errors/request/request.error'
import { PrismaService } from 'src/prisma/prisma.service'
import type { ICurrentUser } from 'src/shared/interfaces/user/user.interface'
import { formatDate } from 'src/utils/formats/date/format-date.util'
import type { ChangeRequestStatusInput } from './input/change-status/change-status-request.input'
import type { LeaveRequestInput } from './input/leave-request/leave-request.input'
import { LeaveWebsiteRequestInput } from './input/leave-website-request/leave-website-request.input'

@Injectable()
export class RequestService {
	constructor(private readonly prisma: PrismaService) {}

	async changeRequestStatus(input: ChangeRequestStatusInput) {
		try {
			return this.prisma.$transaction(async (prisma) => {
				const request = await prisma.requests.update({
					where: { id: input.request_id },
					data: {
						status: input.status,
					},
					select: {
						id: true,
					},
				})

				return request.id
			})
		} catch (error) {
			return REQUEST_ERROR.STATUS()
		}
	}

	async leaveRequest(user: ICurrentUser, input: LeaveRequestInput) {
		const room = await this.prisma.rooms.findUnique({
			where: { id: input.room_id },
			select: {
				id: true,
				property_id: true,
				properties: { select: { owner: true } },
			},
		})

		if (!room) {
			return REQUEST_ERROR.NOT_FOUND_ROOM()
		}

		if (room.properties?.owner === user.id) {
			return REQUEST_ERROR.OWN_PROPERTY()
		}

		if (+input.guests_count < 1) {
			return REQUEST_ERROR.INVALID_GUESTS_COUNT()
		}

		const existing = await this.prisma.requests.findFirst({
			where: {
				room: input.room_id,
				user: user.id,
			},
		})

		if (existing) {
			return REQUEST_ERROR.ALREADY_SENT()
		}

		try {
			await this.prisma.requests.create({
				data: {
					created_at: new Date(),
					property: room.property_id,
					room: input.room_id,
					user: user.id,
					entry_date: new Date(`${formatDate(input.entry_date)}T00:00:00.000Z`),
					exit_date: new Date(`${formatDate(input.exit_date)}T00:00:00.000Z`),
					guests_count: +input.guests_count,
					comment: input.comment,
					name: `${user.first_name} ${user.last_name}`,
					phone: user.phone,
				},
			})

			return true
		} catch (error) {
			console.error('Submit request error:', error)
			return REQUEST_ERROR.FAILED()
		}
	}

	async leaveWebsiteRequest(input: LeaveWebsiteRequestInput) {
		if (+input.guests_count < 1) {
			return REQUEST_ERROR.INVALID_GUESTS_COUNT()
		}

		const existing = await this.prisma.requests.findFirst({
			where: {
				name: input.name,
				phone: input.phone,
			},
		})

		if (existing) {
			return REQUEST_ERROR.ALREADY_SENT()
		}

		try {
			await this.prisma.requests.create({
				data: {
					...(input.room_id && {
						rooms: {
							connect: {
								id: input.room_id,
							},
						},
					}),
					created_at: new Date(),
					entry_date: new Date(`${formatDate(input.entry_date)}T00:00:00.000Z`),
					exit_date: new Date(`${formatDate(input.exit_date)}T00:00:00.000Z`),
					guests_count: +input.guests_count,
					comment: input.comment,
					name: input.name,
					phone: input.phone,
					websites: {
						connect: {
							subdomain: input.website_subdomain,
						},
					},
				},
			})

			return true
		} catch (error) {
			console.error('Submit request error:', error)
			return REQUEST_ERROR.FAILED()
		}
	}
}
