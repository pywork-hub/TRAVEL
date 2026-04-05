import ChevronDownIcon from '@/components/icons/other/ChevronDownIcon'
import { useSelect } from '@/hooks/components/elements/form/select/useSelect.hook'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import type { ISelect } from '@/shared/interfaces/components/elements/form/select/select.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { createElement, type FC } from 'react'
import globalStyles from '../Form.module.scss'
import styles from './Select.module.scss'

const Select: FC<ISelect> = ({
	className,
	label,
	error,
	toggleClassName,
	listClassName,
	itemClassName,
	buttonClassName,
	placeholder,
	icon,
	options,
	value,
	onChange,
}) => {
	const { ref, buttonRef, isShow, toggle } = useOutside<HTMLDivElement>()

	const { selectedOption, otherOptions } = useSelect({
		options,
		value,
		onChange,
	})

	return (
		<div className={formatClassName([globalStyles.field, className])}>
			{label && <label className={globalStyles.label}>{label}</label>}
			{error && <span className={globalStyles.error}>{error.message}</span>}
			<div
				ref={ref}
				className={formatClassName([styles.select, isShow && styles.opened])}
			>
				<button
					type="button"
					ref={buttonRef}
					className={formatClassName([styles.toggle, toggleClassName])}
					onClick={toggle}
				>
					<div className={styles.box}>
						{icon && createElement(icon)}
						<span>{selectedOption ? selectedOption.label : placeholder}</span>
					</div>
					{!placeholder && <ChevronDownIcon />}
				</button>
				{isShow && (
					<ul className={formatClassName([styles.options, listClassName])}>
						{otherOptions.map((option, index) => (
							<li key={index} className={itemClassName}>
								<button
									type="button"
									className={formatClassName([styles.button, buttonClassName])}
									onClick={() => {
										onChange(option.value)
										toggle()
									}}
								>
									<span>{option.label}</span>
								</button>
							</li>
						))}
					</ul>
				)}
			</div>
		</div>
	)
}

export default Select
