import { Injectable } from '@nestjs/common'
import { PROPERTY_ERROR } from 'src/errors/property/property.error'
import { REVIEW_ERROR } from 'src/errors/review/review.error'
import { PrismaService } from 'src/prisma/prisma.service'
import type { AnswerReviewInput } from './input/answer/answer.input'
import type { LeaveReviewInput } from './input/leave/leave-review.input'

@Injectable()
export class ReviewService {
	constructor(private readonly prisma: PrismaService) {}

	async answerReview(userId: number, input: AnswerReviewInput) {
		try {
			return this.prisma.$transaction(async (prisma) => {
				const review = await prisma.reviews.update({
					where: {
						id: input.review_id,
						properties: {
							owner: userId,
						},
					},
					data: {
						reply: input.comment,
					},
					select: {
						comment: true,
					},
				})

				if (!review) {
					return REVIEW_ERROR.NOT_FOUND()
				}

				return review.comment
			})
		} catch {
			return REVIEW_ERROR.ANSWER()
		}
	}

	async leaveReview(userId: number, input: LeaveReviewInput) {
		const isReviewExist = await this.prisma.reviews.findFirst({
			where: {
				users: {
					id: userId,
				},
				property: input.property_id,
			},
		})

		if (isReviewExist) {
			return REVIEW_ERROR.ALREADY_LEFT()
		}

		const property = await this.prisma.properties.findUnique({
			where: {
				id: input.property_id,
			},
			select: {
				id: true,
				owner: true,
			},
		})

		if (!property) {
			return PROPERTY_ERROR.NOT_FOUND()
		}

		if (property.owner === userId) {
			return REVIEW_ERROR.OWN_PROPERTY()
		}

		try {
			await this.prisma.reviews.create({
				data: {
					rating: input.rating,
					comment: input.comment,
					author: userId,
					property: input.property_id,
					status: 'moderation',
				},
			})

			return true
		} catch {
			return REVIEW_ERROR.LEAVE()
		}
	}
}
