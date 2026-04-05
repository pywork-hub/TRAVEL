import { Field, InputType, Int } from '@nestjs/graphql'
import {
	IsNotEmpty,
	IsNumber,
	IsOptional,
	IsString,
	MaxLength,
	Min,
} from 'class-validator'
import { MESSAGES } from 'src/validation/messages/validation.messages'

@InputType()
export class LeaveWebsiteRequestInput {
	@Field(() => Int, { nullable: true })
	@IsNumber({}, MESSAGES.FIELD.TYPE('Room', 'number'))
	@IsOptional(MESSAGES.FIELD.REQUIRED('Room'))
	room_id?: number

	@Field(() => String)
	@IsString(MESSAGES.FIELD.TYPE('Website subdomain', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Website subdomain'))
	website_subdomain: string

	@Field(() => String)
	@IsString(MESSAGES.FIELD.TYPE('Entry date', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Entry date'))
	entry_date: string

	@Field(() => String)
	@IsString(MESSAGES.FIELD.TYPE('Exit date', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Exit date'))
	exit_date: string

	@Field(() => String)
	@IsString(MESSAGES.FIELD.TYPE('Guests count', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Guests count'))
	guests_count: string

	@Field(() => String, { nullable: true })
	@MaxLength(300, MESSAGES.FIELD.LENGTH.MAX('Comment', 300))
	@IsString(MESSAGES.FIELD.TYPE('Comment', 'string'))
	@IsOptional()
	comment?: string

	@Field(() => String)
	@MaxLength(200, MESSAGES.FIELD.LENGTH.MAX('Name', 200))
	@IsString(MESSAGES.FIELD.TYPE('Name', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Name'))
	name: string

	@Field(() => String)
	@IsString(MESSAGES.FIELD.TYPE('Phone', 'string'))
	@IsNotEmpty(MESSAGES.FIELD.REQUIRED('Phone'))
	phone: string
}
