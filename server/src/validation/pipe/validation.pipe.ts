import {
	type ArgumentMetadata,
	BadRequestException,
	ValidationPipe,
} from '@nestjs/common'

export class GqlValidationPipe extends ValidationPipe {
	constructor() {
		super({
			whitelist: true,
			forbidNonWhitelisted: true,
			transform: true,
			exceptionFactory: (errors) => {
				const formattedErrors = errors.map((err) => ({
					field: err.property,
					messages: err.constraints ? Object.values(err.constraints) : [],
				}))

				return new BadRequestException(formattedErrors)
			},
		})
	}

	async transform(value: any, metadata: ArgumentMetadata) {
		return super.transform(value, metadata)
	}
}
