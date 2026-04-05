import { Args, Mutation, Resolver } from '@nestjs/graphql'
import { Auth } from '../auth/decorator/auth.decorator'
import { CurrentUser } from '../user/decorator/current-user.decorator'
import { AnswerReviewInput } from './input/answer/answer.input'
import { LeaveReviewInput } from './input/leave/leave-review.input'
import { ReviewService } from './review.service'

@Resolver()
export class ReviewResolver {
	constructor(private readonly reviewService: ReviewService) {}

	@Auth()
	@Mutation(() => String, { name: 'answerReview' })
	async answerReview(
		@CurrentUser('id') userId: number,
		@Args('input') input: AnswerReviewInput
	) {
		return this.reviewService.answerReview(userId, input)
	}

	@Auth()
	@Mutation(() => Boolean, { name: 'leaveReview' })
	async leaveReview(
		@CurrentUser('id') userId: number,
		@Args('input') input: LeaveReviewInput
	) {
		return this.reviewService.leaveReview(userId, input)
	}
}
