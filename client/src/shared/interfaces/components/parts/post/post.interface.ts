import type { PostFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IPost extends IClassName {
	post: PostFragment
}
