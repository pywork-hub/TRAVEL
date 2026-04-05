export const MESSAGES = {
	FIELD: {
		LENGTH: {
			MIN: (name: string, length: number) => ({
				message: `${name} must be at least ${length} characters.`,
			}),
			MAX: (name: string, length: number) => ({
				message: `${name} must be at most ${length} characters.`,
			}),
			EXACT: (name: string, length: number) => ({
				message: `${name} must be exactly ${length} characters.`,
			}),
		},
		NUMBER: {
			MIN: (name: string, value: number) => ({
				message: `${name} must be at least ${value}.`,
			}),
			MAX: (name: string, value: number) => ({
				message: `${name} must be at most ${value}.`,
			}),
		},
		TYPE: (
			name: string,
			type: 'number' | 'string' | 'boolean' | 'valid URL'
		) => ({
			message: `${name} must be a ${type}.`,
		}),
		VALID: (name: string) => ({ message: `Invalid ${name}.` }),
		REQUIRED: (name: string) => ({ message: `${name} is required.` }),
	},
}
