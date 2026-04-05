import type { ISelect } from '@/shared/interfaces/components/elements/form/select/select.interface'

export const useSelect = ({ options, value }: ISelect) => {
	const selectedOption = options.find((option) => option.value === value)

	const otherOptions = options.filter((option) => option.value !== value)

	return {
		selectedOption,
		otherOptions,
	}
}
