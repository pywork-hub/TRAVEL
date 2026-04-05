import { Injectable } from '@nestjs/common'
import type { Prisma } from '@prisma/client'
import { DefaultArgs } from '@prisma/client/runtime/library'
import { DirectusService } from 'src/api/directus/directus.service'
import { PROPERTY_ERROR } from 'src/errors/property/property.error'
import { USER_ERROR } from 'src/errors/user/user.error'
import { PrismaService } from 'src/prisma/prisma.service'
import { formatProperty } from 'src/utils/formats/property/format-property.util'
import { generatePrices } from 'src/utils/helpers/prices/generate-prices.util'
import { generateSlug } from 'src/utils/helpers/slug/generate-slug.util'
import { HostingService } from '../hosting/hosting.service'
import { EditPropertyInput } from './inputs/edit/edit.input'
import type { UpdatePriceInput } from './inputs/update/price/price.input'
import { EDIT_PROPERTY_SELECT } from './selects/edit/edit.select'

@Injectable()
export class PropertyService {
	constructor(
		private readonly prisma: PrismaService,
		private readonly directusService: DirectusService,
		private readonly hostingService: HostingService
	) {}

	async byId(id: number, select: Prisma.propertiesSelect) {
		const property = await this.prisma.properties.findUnique({
			where: {
				id,
			},
			select,
		})

		if (!property) {
			return PROPERTY_ERROR.NOT_FOUND()
		}

		return property
	}

	async getPropertyForEdit(userId: number, propertyId?: number) {
		let property

		if (propertyId) {
			property = await this.prisma.properties.findUnique({
				where: {
					id: propertyId,
					owner: userId,
				},
				select: EDIT_PROPERTY_SELECT,
			})

			if (!property) {
				return PROPERTY_ERROR.NOT_FOUND()
			}
		}

		const dbCategories = await this.prisma.categories.findMany({
			select: {
				id: true,
				name_singular: true,
			},
		})

		const dbDirections = await this.prisma.directions.findMany({
			select: {
				id: true,
				short_heading: true,
			},
		})

		const dbPropertyFeatures =
			await this.prisma.property_features_item.findMany({
				select: {
					id: true,
					name: true,
				},
			})

		const dbRoomFeatures = await this.prisma.room_features_item.findMany({
			select: {
				id: true,
				name: true,
			},
		})

		const dbBeds = await this.prisma.beds.findMany({
			select: {
				id: true,
				name: true,
			},
		})

		const categories =
			dbCategories.map((category) => ({
				label: category.name_singular,
				value: category.id,
			})) || []

		const directions =
			dbDirections.map((direction) => ({
				label: direction.short_heading,
				value: direction.id,
			})) || []

		const property_features =
			dbPropertyFeatures.map((feature) => ({
				label: feature.name,
				value: feature.id,
			})) || []

		const room_features =
			dbRoomFeatures.map((feature) => ({
				label: feature.name,
				value: feature.id,
			})) || []

		const beds =
			dbBeds.map((bed) => ({
				label: bed.name,
				value: bed.id,
			})) || []

		return {
			property: property ? formatProperty(property) : null,
			categories,
			directions,
			property_features,
			room_features,
			beds,
		}
	}

	async editProperty(userId: number, input: EditPropertyInput) {
		const propertiesFolder = 'ef0dac44-ca1b-4328-8180-3861e3e02f04'
		const roomsFolder = '1833fc93-df37-4142-906e-f6b1f4d91eee'

		const uploadedFileIds: string[] = []
		const filesToDeleteLater: string[] = []
		let subdomainToDelete: any

		try {
			let posterId = input.old_poster?.id || ''
			if (input.new_poster) {
				const uploadedPoster = await input.new_poster
				posterId = await this.directusService.uploadFile(
					uploadedPoster,
					propertiesFolder
				)
				uploadedFileIds.push(posterId)

				if (input.old_poster) {
					filesToDeleteLater.push(input.old_poster.id)
				}
			}

			let bannerId = input.old_banner?.id || ''
			if (input.new_banner) {
				const uploadedBanner = await input.new_banner
				bannerId = await this.directusService.uploadFile(
					uploadedBanner,
					propertiesFolder
				)
				uploadedFileIds.push(bannerId)

				if (input.old_banner) {
					filesToDeleteLater.push(input.old_banner.id)
				}
			}

			const newFilesIds: string[] = []
			if (input.new_files) {
				for (const file of input.new_files) {
					const id = await this.directusService.uploadFile(
						file,
						propertiesFolder
					)
					uploadedFileIds.push(id)
					newFilesIds.push(id)
				}
			}

			const roomFileIds: Record<string, string[]> = {}

			const result = await this.prisma.$transaction(async (tx) => {
				let locationId: number
				let seoId: number

				if (input.location.id) {
					const location = await tx.locations.update({
						where: { id: input.location.id },
						data: {
							lat: input.location.lat,
							lng: input.location.lng,
							city: input.location.city,
							country: input.location.country,
							full_address: input.location.full_address,
						},
						select: { id: true },
					})

					locationId = location.id
				} else {
					const location = await tx.locations.create({
						data: {
							lat: input.location.lat,
							lng: input.location.lng,
							city: input.location.city,
							country: input.location.country,
							full_address: input.location.full_address,
						},
						select: { id: true },
					})

					locationId = location.id
				}

				if (input.seo.id) {
					const seo = await tx.seo.update({
						where: {
							id: input.seo.id,
						},
						data: {
							title: input.seo.title,
							description: input.seo.description,
						},
						select: {
							id: true,
						},
					})

					seoId = seo.id
				} else {
					const seo = await tx.seo.create({
						data: {
							title: input.seo.title,
							description: input.seo.description,
						},
						select: {
							id: true,
						},
					})

					seoId = seo.id
				}

				const propertyFromDb = input.id
					? await tx.properties.findUnique({
							where: { id: input.id },
							include: {
								properties_files: true,
								rooms: { include: { rooms_files: true } },
							},
						})
					: null

				for (const [roomIndex, room] of input.rooms.entries()) {
					const dbRoom = propertyFromDb?.rooms.find((r) => r.id === room.id)

					const oldRoomFilesIds = room.old_files?.map((file) => file.id) || []

					const roomFilesToDelete =
						dbRoom?.rooms_files
							.map((f) => f.directus_files_id)
							.filter((id) => id && !oldRoomFilesIds.includes(id)) || []

					filesToDeleteLater.push(...roomFilesToDelete.map(String))

					const newRoomFilesIds: string[] = []
					for (const file of room.new_files || []) {
						const uploadedId = await this.directusService.uploadFile(
							file,
							roomsFolder
						)
						uploadedFileIds.push(uploadedId)
						newRoomFilesIds.push(uploadedId)
					}

					roomFileIds[roomIndex] = [...oldRoomFilesIds, ...newRoomFilesIds]
				}

				const filesToKeep = input.old_files?.map((file) => file.id) || []
				const filesToDelete =
					propertyFromDb?.properties_files
						.map((f) => f.directus_files_id)
						.filter((id) => id && !filesToKeep.includes(id)) || []

				filesToDeleteLater.push(...filesToDelete.map(String))

				const roomsToCreate = input.rooms.filter((r) => !r.id)
				const roomsToUpdate = input.rooms.filter(
					(r): r is typeof r & { id: number } => r.id !== undefined
				)

				const data = {
					seo: seoId,
					name: input.name,
					slug: generateSlug(input.name),
					description: input.description,
					arrival: input.arrival,
					departure: input.departure,
					accept_children: input.accept_children,
					accept_animals: input.accept_animals,
					accept_smoking: input.accept_smoking,
					prepayment: input.prepayment,
					cancellation_policy: input.cancellation_policy,
					location: locationId,
					owner: userId,
					category: +input.category,
					direction: +input.direction,
					poster: posterId,
					banner: bannerId,
				}

				const property = input.id
					? await tx.properties.update({
							where: { id: input.id },
							data: {
								...data,
								properties_files: {
									deleteMany: filesToDelete.map((id) => ({
										directus_files_id: id,
									})),
									create: newFilesIds.map((id) => ({
										directus_files_id: id,
									})),
								},
								properties_property_features_item: {
									deleteMany: {},
									create: input.features.map((id) => ({
										property_features_item_id: +id,
									})),
								},
								accordions: {
									deleteMany: {},
									create: input.accordions.map((a) => ({
										heading: a.heading,
										description: a.description,
									})),
								},
								rooms: {
									deleteMany: {
										id: {
											notIn: roomsToUpdate.map((r) => r.id),
										},
									},
									create: roomsToCreate.map((room, index) => ({
										name: room.name,
										guests_count: +room.guests_count,
										rooms_count: +room.rooms_count,
										extra_beds_count: +room.extra_beds_count,
										area: +room.area,
										rooms_beds: {
											create: room.beds.map((bed) => ({
												count: +bed.count,
												bed: +bed.bed,
											})),
										},
										rooms_room_features_item: {
											create: room.features.map((id) => ({
												room_features_item_id: +id,
											})),
										},
										rooms_files: {
											create: roomFileIds[index].map((id) => ({
												directus_files_id: id,
											})),
										},
									})),
									update: roomsToUpdate.map((room, index) => ({
										where: { id: room.id },
										data: {
											name: room.name,
											guests_count: +room.guests_count,
											rooms_count: +room.rooms_count,
											extra_beds_count: +room.extra_beds_count,
											area: +room.area,
											rooms_beds: {
												deleteMany: {},
												create: room.beds.map((bed) => ({
													count: +bed.count,
													bed: +bed.bed,
												})),
											},
											rooms_room_features_item: {
												deleteMany: {},
												create: room.features.map((id) => ({
													room_features_item_id: +id,
												})),
											},
											rooms_files: {
												deleteMany: {},
												create: roomFileIds[index].map((id) => ({
													directus_files_id: id,
												})),
											},
										},
									})),
								},
							},
							select: EDIT_PROPERTY_SELECT,
						})
					: await tx.properties.create({
							data: {
								...data,
								created_at: new Date(),
								properties_files: {
									create: newFilesIds.map((id) => ({
										directus_files_id: id,
									})),
								},
								properties_property_features_item: {
									create: input.features.map((id) => ({
										property_features_item_id: +id,
									})),
								},
								accordions: {
									create: input.accordions.map((a) => ({
										heading: a.heading,
										description: a.description,
									})),
								},
								rooms: {
									create: input.rooms.map((room, index) => ({
										name: room.name,
										guests_count: +room.guests_count,
										rooms_count: +room.rooms_count,
										extra_beds_count: +room.extra_beds_count,
										area: +room.area,
										rooms_beds: {
											create: room.beds.map((bed) => ({
												count: +bed.count,
												bed: +bed.bed,
											})),
										},
										rooms_room_features_item: {
											create: room.features.map((id) => ({
												room_features_item_id: +id,
											})),
										},
										rooms_files: {
											create: roomFileIds[index].map((id) => ({
												directus_files_id: id,
											})),
										},
									})),
								},
							},
							select: EDIT_PROPERTY_SELECT,
						})

				if (roomsToCreate.length > 0) {
					const newRooms = await tx.rooms.findMany({
						where: {
							property_id: property.id,
							id: {
								notIn: roomsToUpdate.map((r) => r.id),
							},
						},
						select: { id: true },
					})

					if (newRooms.length > 0) {
						await tx.prices.createMany({
							data: newRooms.flatMap((room) =>
								generatePrices(0).map((price) => ({
									year: price.year,
									month: price.month,
									price: price.price,
									room: room.id,
									property: property.id,
								}))
							),
						})
					}
				}

				if (property) {
					const isWebsiteExist = await tx.websites.findFirst({
						where: {
							properties: {
								id: property.id,
							},
						},
					})

					if (!isWebsiteExist) {
						const subdomain = await this.generateUniqueSubdomain(
							tx.websites,
							property.slug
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
											id: property.id,
										},
									},
									subdomain,
									subdomain_id: subdomainId,
								},
							})
						}
					}
				}

				return formatProperty(property)
			})

			for (const id of filesToDeleteLater) {
				try {
					await this.directusService.deleteFile(id)
				} catch (e) {
					console.log('Error deleting Directus file:', id, e)
				}
			}

			return result
		} catch (error) {
			console.log(error)
			for (const id of uploadedFileIds) {
				try {
					await this.directusService.deleteFile(id)
				} catch (e) {
					console.log('Error deleting file from Directus:', e)
				}
			}

			if (subdomainToDelete) {
				await this.hostingService.deleteSubdomain(subdomainToDelete)
			}
		}
	}

	async deleteProperty(propertyId: number) {
		try {
			return await this.prisma.$transaction(async (tx) => {
				await tx.views.deleteMany({
					where: { property: propertyId },
				})

				await tx.favorites.deleteMany({
					where: { properties_id: propertyId },
				})

				await tx.reviews.deleteMany({
					where: { property: propertyId },
				})

				await tx.requests.deleteMany({
					where: { property: propertyId },
				})

				await tx.properties_users.deleteMany({
					where: { properties_id: propertyId },
				})

				await tx.users_properties.deleteMany({
					where: { properties_id: propertyId },
				})

				await tx.sliders_properties.deleteMany({
					where: { properties_id: propertyId },
				})

				await tx.properties_property_features_item.deleteMany({
					where: { properties_id: propertyId },
				})

				await tx.properties_files.deleteMany({
					where: { properties_id: propertyId },
				})

				await tx.prices.deleteMany({
					where: { property: propertyId },
				})

				const website = await tx.websites.findFirst({
					where: { property: propertyId },
					select: {
						subdomain_id: true,
					},
				})

				if (website?.subdomain_id) {
					await this.hostingService.deleteSubdomain(website.subdomain_id)
				}

				await tx.websites.deleteMany({
					where: { property: propertyId },
				})

				const rooms = await tx.rooms.findMany({
					where: { property_id: propertyId },
					select: { id: true },
				})

				const roomIds = rooms.map((r) => r.id)

				if (roomIds.length) {
					await tx.rooms_files.deleteMany({
						where: { rooms_id: { in: roomIds } },
					})

					await tx.rooms_room_features_item.deleteMany({
						where: { rooms_id: { in: roomIds } },
					})

					await tx.rooms_beds.deleteMany({
						where: { room_id: { in: roomIds } },
					})

					await tx.prices.deleteMany({
						where: { room: { in: roomIds } },
					})

					await tx.requests.deleteMany({
						where: { room: { in: roomIds } },
					})

					await tx.rooms.deleteMany({
						where: { id: { in: roomIds } },
					})
				}

				await tx.properties.delete({
					where: { id: propertyId },
				})

				return true
			})
		} catch (error) {
			console.log(error)
			return false
		}
	}

	async updatePrices(inputs: UpdatePriceInput[]) {
		try {
			const prices = await this.prisma.$transaction(
				inputs.map((input) =>
					this.prisma.prices.updateManyAndReturn({
						where: {
							room: input.room,
							year: input.year,
							month: input.month,
						},
						data: {
							price: input.price,
						},
						select: {
							room: true,
							year: true,
							month: true,
							price: true,
						},
					})
				)
			)

			const flat = prices.flat()

			return flat
		} catch (error) {
			console.error(error)
			throw error
		}
	}

	async toggleFavorite(userId: number, propertyId: number) {
		try {
			const user = await this.prisma.users.findUnique({
				where: { id: userId },
				select: { favorites: { select: { properties_id: true } } },
			})

			if (!user) {
				return USER_ERROR.NOT_FOUND()
			}

			const favorites = user.favorites || []
			const alreadyFavorite = favorites.some(
				(fav) => fav.properties_id === propertyId
			)

			if (!alreadyFavorite && favorites.length >= 50) {
				return PROPERTY_ERROR.FAVORITE_LIMIT()
			}

			if (alreadyFavorite) {
				await this.prisma.favorites.deleteMany({
					where: {
						users_id: userId,
						properties_id: propertyId,
					},
				})
			} else {
				await this.prisma.favorites.create({
					data: {
						users_id: userId,
						properties_id: propertyId,
					},
				})
			}

			return propertyId
		} catch (error) {
			console.error('Toggle favorite error:', error)
			return PROPERTY_ERROR.FAVORITE()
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
