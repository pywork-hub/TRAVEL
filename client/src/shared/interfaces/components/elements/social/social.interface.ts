import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { TypeSocialItem } from '@/shared/types/components/elements/social/social.type'

export interface ISocial extends IClassName {
	items: TypeSocialItem[]
}
