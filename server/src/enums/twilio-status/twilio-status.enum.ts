import { registerEnumType } from '@nestjs/graphql'

export enum TwilioStatus {
	APPROVED = 'approved',
	PENDING = 'pending',
}

registerEnumType(TwilioStatus, {
	name: 'TwilioStatus',
})
