import type {
	IFormCommonValidation,
	IFormLengthValidation,
	IFormMatchValidation,
	IFormNumberValidation,
	IFormRequiredValidation,
} from '@/shared/interfaces/validations/validations.interface'
import { digitsRegex } from '@/utils/regex/digits.regex'
import { emailRegex } from '@/utils/regex/email.regex'
import { phoneRegex } from '@/utils/regex/phone.regex'
import { twilioPhoneVerificationCodeRegex } from '@/utils/regex/twilio-phone-verification-code.regex'
import { urlRegex } from '@/utils/regex/url.regex'

export const FORM_VALIDATIONS = {
	REQUIRED: ({ required }: IFormRequiredValidation) => ({
		required,
	}),
	NUMBER: ({ required, min, max }: IFormNumberValidation) => ({
		required,
		min,
		max,
	}),
	DIGITS: ({ required, message }: IFormCommonValidation) => ({
		required,
		pattern: {
			value: digitsRegex,
			message,
		},
	}),
	LENGTH: ({
		required,
		length,
		minLength,
		maxLength,
	}: IFormLengthValidation) => ({
		required,
		length,
		minLength,
		maxLength,
	}),
	EMAIL: ({ required, message }: IFormCommonValidation) => ({
		required,
		pattern: {
			value: emailRegex,
			message,
		},
	}),
	PHONE: ({ required, message }: IFormCommonValidation) => ({
		required,
		pattern: {
			value: phoneRegex,
			message,
		},
	}),
	WEBSITE: ({ required, message }: IFormCommonValidation) => ({
		required,
		pattern: {
			value: urlRegex,
			message,
		},
	}),
	MATCH: ({ matchValue, message }: IFormMatchValidation) => ({
		validate: (value: string) => value === matchValue || message,
	}),
	TWILIO_VERIFICATION_CODE: ({ required, message }: IFormCommonValidation) => ({
		required,
		pattern: {
			value: twilioPhoneVerificationCodeRegex,
			message,
		},
	}),
}
