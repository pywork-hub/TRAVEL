import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/prisma/prisma.service'
import type { CreateViewInput } from './inputs/create/create.input'

@Injectable()
export class ViewService {
	constructor(private readonly prisma: PrismaService) {}

	async createView(input: CreateViewInput) {
		try {
			await this.prisma.views.create({
				data: {
					viewed_at: new Date(),
					...(input.property_id && {
						properties: {
							connect: {
								id: input.property_id,
							},
						},
					}),
					...(input.subdomain && {
						websites: {
							connect: {
								subdomain: input.subdomain,
							},
						},
					}),
				},
			})

			return true
		} catch {
			return false
		}
	}
}
