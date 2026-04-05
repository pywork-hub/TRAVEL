import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { TypeNetwork } from '@/shared/types/components/parts/network/network.type'

export interface INetwork extends IClassName {
	network: TypeNetwork
}
