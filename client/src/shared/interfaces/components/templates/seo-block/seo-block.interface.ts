import type { SeoBlockFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface ISeoBlock extends IClassName {
	block: SeoBlockFragment
}
