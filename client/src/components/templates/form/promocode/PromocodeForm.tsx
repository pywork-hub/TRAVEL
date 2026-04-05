import Field from '@/components/elements/form/field/Field'
import Loader from '@/components/elements/loader/Loader'
import type { IPromocodeForm } from '@/shared/interfaces/components/templates/form/form.interface'
import type { FC } from 'react'
import styles from './PromocodeForm.module.scss'

const PromocodeForm: FC<IPromocodeForm> = ({ form }) => {
	return (
		<form className={styles.form} onSubmit={form.handleSubmit(form.onSubmit)}>
			<div className={styles.row}>
				<Field
					{...form.register('code')}
					className={styles.field}
					inputClassName={styles.input}
					placeholder="Промокод"
				/>
				{form.isLoading ? (
					<div className={styles.submit}>
						<Loader className={styles.loader} />
					</div>
				) : (
					<button className={styles.submit}>Применить</button>
				)}
			</div>
		</form>
	)
}

export default PromocodeForm
