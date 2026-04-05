import EyeIcon from '@/components/icons/other/EyeIcon'
import EyeOffIcon from '@/components/icons/other/EyeOffIcon'
import type { IPassword } from '@/shared/interfaces/components/elements/form/password/password.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { useState, type FC } from 'react'
import globalStyles from '../Form.module.scss'
import styles from './Password.module.scss'

const Password: FC<IPassword> = ({
	className,
	boxClassName,
	inputClassName,
	switchClassName,
	label,
	error,
	...rest
}) => {
	const [isShow, setIsShow] = useState(false)

	return (
		<div className={formatClassName([globalStyles.field, className])}>
			{label && <label className={globalStyles.label}>{label}</label>}
			{error && <span className={globalStyles.error}>{error.message}</span>}
			<div className={formatClassName([styles.box, boxClassName])}>
				<input
					type={isShow ? 'text' : 'password'}
					className={formatClassName([
						globalStyles.input,
						styles.input,
						inputClassName,
					])}
					{...rest}
				/>
				<button
					type="button"
					className={formatClassName([styles.switch, switchClassName])}
					onClick={() => setIsShow((prev) => !prev)}
				>
					{isShow ? <EyeOffIcon /> : <EyeIcon />}
				</button>
			</div>
		</div>
	)
}

export default Password
