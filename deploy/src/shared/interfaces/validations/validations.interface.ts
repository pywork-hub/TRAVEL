export interface IFormRequiredValidation {
	required: string
}

export interface IFormCommonValidation {
	required?: string
	message: string
}

export interface IFormLengthValidation {
	required?: string
	length?: {
		value: number
		message: string
	}
	minLength?: {
		value: number
		message: string
	}
	maxLength?: {
		value: number
		message: string
	}
}

export interface IFormNumberValidation {
	required: string
	min?: {
		value: number
		message: string
	}
	max?: {
		value: number
		message: string
	}
}

export interface IFormMatchValidation {
	matchValue: string
	message: string
}
