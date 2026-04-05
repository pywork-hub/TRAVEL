import type { AccordionFragment } from '@/__generated__/directus/output'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'

export interface IAccordion extends IClassName {
	accordion: AccordionFragment
}
