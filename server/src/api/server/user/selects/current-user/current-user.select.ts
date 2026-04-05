import type { Prisma } from '@prisma/client'

export const CURRENT_USER_SELECT: Prisma.usersSelect = {
	id: true,
	first_name: true,
	last_name: true,
	email: true,
	phone: true,
	favorites: {
		select: {
			properties_id: true,
		},
	},
	directus_files: {
		select: {
			filename_disk: true,
			description: true,
		},
	},
}
