import {
	type ICapturePayment,
	type ICreatePayment,
	YooCheckout,
} from '@a2seven/yoo-checkout'
import { BadRequestException, Injectable } from '@nestjs/common'
import { Prisma } from '@prisma/client'
import { DefaultArgs } from '@prisma/client/runtime/library'
import { PrismaService } from 'src/prisma/prisma.service'
import { HostingService } from '../hosting/hosting.service'
import { PromocodeService } from '../promocode/promocode.service'
import { PropertyService } from '../property/property.service'
import type { CreatePaymentInput } from './inputs/create/create.input'

const yookassa = new YooCheckout({
	shopId: process.env.YOOKASSA_ID as string,
	secretKey: process.env.YOOKASSA_TOKEN as string,
})

@Injectable()
export class PaymentService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly promocodeService: PromocodeService,
		private readonly propertyService: PropertyService,
		private readonly hostingService: HostingService
	) {}

	async createPayment(input: CreatePaymentInput) {
		let promocode

		if (input.code) {
			promocode = await this.promocodeService.applyPromocode({
				code: input.code,
			})
		}

		const property = await this.propertyService.byId(input.propertyId, {
			id: true,
			categories: {
				select: {
					service_price: true,
				},
			},
		})

		let price = (property.categories as any).service_price

		if (promocode) {
			if (promocode.isFixed) {
				price = price - promocode.value
			} else {
				price = ((100 - promocode.value) * price) / 100
			}
		}

		return this.yookassaCreatePayment(
			property.id,
			price,
			`${process.env.NEXT_APP_URL}/account/payment`
		)
	}

	async checkYookassaStatus(input: any) {
		const id = +input.object.metadata.id

		if (!id) {
			return
		}

		if (input.event === 'payment.waiting_for_capture') {
			const capturePayload: ICapturePayment = {
				amount: {
					value: input.object.amount.value,
					currency: 'RUB',
				},
			}

			const payment = await yookassa.capturePayment(
				input.object.id,
				capturePayload
			)

			return payment
		}

		if (input.event === 'payment.succeeded') {
			const property = await this.prisma.properties.findUnique({
				where: { id },
				select: {
					paid_until: true,
				},
			})

			if (!property) {
				return
			}

			const now = new Date()

			let newPaidUntil: Date

			if (!property.paid_until) {
				newPaidUntil = new Date(now.setFullYear(now.getFullYear() + 1))
			} else {
				const paidUntil = new Date(property.paid_until)

				if (paidUntil > new Date()) {
					newPaidUntil = new Date(
						paidUntil.setFullYear(paidUntil.getFullYear() + 1)
					)
				} else {
					newPaidUntil = new Date()
					newPaidUntil.setFullYear(newPaidUntil.getFullYear() + 1)
				}
			}

			let subdomainToDelete: any

			const updatedPoperty = await this.prisma.properties.update({
				where: { id },
				data: {
					paid_until: newPaidUntil,
				},
				select: {
					slug: true,
				},
			})

			if (updatedPoperty) {
				try {
					await this.prisma.$transaction(async (tx) => {
						const isWebsiteExist = await tx.websites.findFirst({
							where: {
								properties: {
									id,
								},
							},
						})

						if (!isWebsiteExist) {
							const subdomain = await this.generateUniqueSubdomain(
								tx.websites,
								updatedPoperty.slug
							)

							const subdomainId =
								await this.hostingService.createSubdomain(subdomain)

							console.log('SUBDOMAIN ID: ', subdomainId)
							if (subdomainId) {
								subdomainToDelete = subdomainId

								await tx.websites.create({
									data: {
										created_at: new Date(),
										properties: {
											connect: {
												id,
											},
										},
										subdomain,
										subdomain_id: subdomainId,
									},
								})
							}
						}
					})

					return true
				} catch (error) {
					if (subdomainToDelete) {
						await this.hostingService.deleteSubdomain(subdomainToDelete)
					}

					return false
				}
			}
		}

		return true
	}

	private async yookassaCreatePayment(
		id: number,
		amount: number,
		redirectUrl: string
	) {
		const createPayload: ICreatePayment = {
			amount: {
				value: `${amount}.00`,
				currency: 'RUB',
			},
			payment_method_data: {
				type: 'bank_card',
			},
			confirmation: {
				type: 'redirect',
				return_url: redirectUrl,
			},
			metadata: {
				id,
			},
		}

		try {
			const payment = await yookassa.createPayment(createPayload)

			return payment.confirmation.confirmation_url
		} catch (error) {
			throw new BadRequestException('Ошибка во время пополнения баланса.')
		}
	}

	async generateUniqueSubdomain(
		tx: Prisma.websitesDelegate<DefaultArgs, Prisma.PrismaClientOptions>,
		base: string
	) {
		let subdomain = base
		let exists = true

		while (exists) {
			const found = await tx.findFirst({
				where: { subdomain },
			})

			if (!found) break

			subdomain = `${base}-${Math.random().toString(36).slice(2, 7)}`
		}

		return subdomain
	}
}
