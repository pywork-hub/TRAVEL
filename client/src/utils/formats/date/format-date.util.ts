import type { DateFragment } from '@/__generated__/directus/output'
import { DATE_BASE } from '@/base/common/common.base'

export const formatDate = (date: DateFragment) => {
	return `${date.day} ${DATE_BASE.MONTHS.LOWERCASE[date.month - 1]} ${
		date.year
	}`
}
