import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { forwardRef } from 'react'
import styles from './Card.module.scss'

const Card = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
	({ className, ...props }, ref) => (
		<div
			ref={ref}
			className={formatClassName([styles.card, className])}
			{...props}
		/>
	)
)
Card.displayName = 'Card'

const CardContent = forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div
		ref={ref}
		className={formatClassName([styles.wrapper, className])}
		{...props}
	/>
))
CardContent.displayName = 'CardContent'

const CardFooter = forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
	<div
		ref={ref}
		className={formatClassName([styles.footer, className])}
		{...props}
	/>
))
CardFooter.displayName = 'CardFooter'

export { Card, CardContent, CardFooter }
