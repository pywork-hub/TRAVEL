import { Field, InputType } from '@nestjs/graphql'
import {
	IsNotEmpty,
	IsOptional,
	IsString,
	IsUrl,
	MaxLength,
} from 'class-validator'
import { type FileUpload, GraphQLUpload } from 'graphql-upload-ts'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class EditProfileInput {
	@Field(() => String, { nullable: true })
	@IsOptional()
	old_avatar?: string

	@Field(() => GraphQLUpload, { nullable: true })
	@IsOptional()
	new_avatar?: FileUpload

	@Field(() => String)
	@MaxLength(100, MESSAGES.FIELD.LENGTH.MAX('First name', 100))
	@IsString(MESSAGES.FIELD.TYPE('First name', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('First Name'))
	first_name: string

	@Field(() => String)
	@MaxLength(100, MESSAGES.FIELD.LENGTH.MAX('Last name', 100))
	@IsString(MESSAGES.FIELD.TYPE('Last name', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Last name'))
	last_name: string

	@Field(() => String, { nullable: true })
	@IsString(MESSAGES.FIELD.TYPE('Whatsapp', 'string'))
	@IsOptional()
	whatsapp?: string

	@Field(() => String, { nullable: true })
	@IsString(MESSAGES.FIELD.TYPE('Max', 'string'))
	@IsOptional()
	max?: string

	@Field(() => String, { nullable: true })
	@IsString(MESSAGES.FIELD.TYPE('Telegram', 'string'))
	@IsOptional()
	telegram?: string

	@Field(() => String, { nullable: true })
	@IsString(MESSAGES.FIELD.TYPE('Website', 'string'))
	@IsOptional()
	@IsUrl({}, MESSAGES.FIELD.TYPE('Website', 'valid URL'))
	@MaxLength(200, MESSAGES.FIELD.LENGTH.MAX('Website', 200))
	website?: string
}
