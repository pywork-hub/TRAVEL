import type { IContainer } from '@/shared/interfaces/components/common/container/container.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import type { FC } from 'react'
import styles from './Container.module.scss'

const Container: FC<IContainer> = ({
	className,
	children,
	isDisabled,
	size = 'md',
}) => {
	return (
		<div
			className={formatClassName([
				styles.container,
				styles[size],
				isDisabled && styles.disabled,
				className,
			])}
		>
			{children}
		</div>
	)
}

export default Container
