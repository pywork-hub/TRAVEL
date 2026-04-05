import PencilIcon from '@/components/icons/other/PencilIcon'
import TrashIcon from '@/components/icons/other/TrashIcon'
import type { IUpload } from '@/shared/interfaces/components/elements/form/upload/upload.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { type FC } from 'react'
import globalStyles from '../Form.module.scss'
import styles from './Upload.module.scss'

const Upload: FC<IUpload> = ({
	className,
	mediaClassName,
	inputClassName,
	type,
	label,
	error,
	onChange,
	onDelete,
	children,
	...rest
}) => {
	return (
		<div className={formatClassName([globalStyles.field, className])}>
			{label && <label className={globalStyles.label}>{label}</label>}
			{error && <span className={globalStyles.error}>{error.message}</span>}
			{children && (
				<div className={formatClassName([styles.media, mediaClassName])}>
					{onDelete && (
						<button type="button" className={styles.delete} onClick={onDelete}>
							<TrashIcon />
						</button>
					)}
					{children}
					<label className={styles.overlay}>
						<input
							hidden
							type="file"
							className={formatClassName([styles.input, inputClassName])}
							onChange={(e) => {
								const file = e.target.files?.[0] ?? null

								onChange?.(file)
							}}
							{...rest}
						/>
						<PencilIcon />
					</label>
				</div>
			)}
		</div>
	)
}

export default Upload
