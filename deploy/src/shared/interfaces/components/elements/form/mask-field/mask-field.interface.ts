import type { MaskOptions } from '@react-input/mask'
import type { IField } from '../field/field.interface'

export interface IMaskField extends IField {
	settings: MaskOptions
}
