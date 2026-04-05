import { GUESTS_COUNT } from '@/base/common/common.base'
import { ACCOUNT_EDIT_PROPERTY_BASE } from '@/base/content/account/account-properties.base'
import Image from '@/components/common/image/Image'
import Checkbox from '@/components/elements/form/checkbox/Checkbox'
import Field from '@/components/elements/form/field/Field'
import Select from '@/components/elements/form/select/Select'
import Upload from '@/components/elements/form/upload/Upload'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import TrashIcon from '@/components/icons/other/TrashIcon'
import type { IEditPropertyRoomForm } from '@/shared/interfaces/components/templates/form/form.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import { useMemo, type FC } from 'react'
import { Controller, useFieldArray } from 'react-hook-form'
import styles from '../EditPropertyForm.module.scss'

const EditPropertyRoomForm: FC<IEditPropertyRoomForm> = ({
	errors,
	roomIndex,
	form,
	roomForm,
	data,
}) => {
	const bedForm = useFieldArray({
		control: form.control,
		name: `rooms.${roomIndex}.beds`,
	})

	const fileUrlMap = useMemo(() => new Map<File, string>(), [])

	const oldFiles = form.watch(`rooms.${roomIndex}.old_files`) || ['']
	const newFiles = form.watch(`rooms.${roomIndex}.new_files`) || []

	const files = useMemo(() => {
		let files: (string | '')[] = []

		const allFiles = [...oldFiles, ...newFiles]
		files = allFiles.filter(Boolean).map((f) => {
			if (f instanceof File) {
				return f
			}

			return f.filename_disk ?? ''
		})

		if (!files.includes('') && files.length < 20) {
			files.push('')
		}

		return files
	}, [newFiles, oldFiles, fileUrlMap])

	return (
		<div key={roomIndex} className={styles.block}>
			<span className={styles.number}>{roomIndex + 1}</span>
			<div className={styles.fields}>
				<Field
					{...form.register(
						`rooms.${roomIndex}.name`,
						FORM_VALIDATIONS.REQUIRED({
							required:
								ACCOUNT_EDIT_PROPERTY_BASE.ROOM.NAME.VALIDATIONS.REQUIRED,
						})
					)}
					inputClassName={styles.input}
					label={ACCOUNT_EDIT_PROPERTY_BASE.ROOM.NAME.PLACEHOLDER}
					error={form.formState.errors?.rooms?.[roomIndex]?.name}
				/>
				<div className={styles.row}>
					<Controller
						name={`rooms.${roomIndex}.guests_count`}
						control={form.control}
						render={({ field: { value, onChange }, fieldState: { error } }) => (
							<Select
								toggleClassName={styles.toggle}
								listClassName={styles.list}
								itemClassName={styles.item}
								buttonClassName={styles.button}
								options={GUESTS_COUNT}
								value={value}
								onChange={onChange}
								error={error}
								label={ACCOUNT_EDIT_PROPERTY_BASE.ROOM.GUESTS_COUNT.PLACEHOLDER}
							/>
						)}
						rules={FORM_VALIDATIONS.NUMBER({
							required:
								ACCOUNT_EDIT_PROPERTY_BASE.ROOM.GUESTS_COUNT.VALIDATIONS
									.REQUIRED,
							min: {
								value: 1,
								message:
									ACCOUNT_EDIT_PROPERTY_BASE.ROOM.GUESTS_COUNT.VALIDATIONS.MIN,
							},
							max: {
								value: 10,
								message:
									ACCOUNT_EDIT_PROPERTY_BASE.ROOM.GUESTS_COUNT.VALIDATIONS.MAX,
							},
						})}
					/>
					<Field
						{...form.register(
							`rooms.${roomIndex}.rooms_count`,
							FORM_VALIDATIONS.NUMBER({
								required:
									ACCOUNT_EDIT_PROPERTY_BASE.ROOM.ROOMS_COUNT.VALIDATIONS
										.REQUIRED,
								min: {
									value: 1,
									message:
										ACCOUNT_EDIT_PROPERTY_BASE.ROOM.ROOMS_COUNT.VALIDATIONS.MIN,
								},
								max: {
									value: 10,
									message:
										ACCOUNT_EDIT_PROPERTY_BASE.ROOM.ROOMS_COUNT.VALIDATIONS.MAX,
								},
							})
						)}
						inputClassName={styles.input}
						label={ACCOUNT_EDIT_PROPERTY_BASE.ROOM.ROOMS_COUNT.PLACEHOLDER}
						error={form.formState.errors?.rooms?.[roomIndex]?.rooms_count}
					/>
				</div>
				<div className={styles.row}>
					<Field
						{...form.register(
							`rooms.${roomIndex}.extra_beds_count`,
							FORM_VALIDATIONS.NUMBER({
								required:
									ACCOUNT_EDIT_PROPERTY_BASE.ROOM.EXTRA_BEDS_COUNT.VALIDATIONS
										.REQUIRED,
								min: {
									value: 1,
									message:
										ACCOUNT_EDIT_PROPERTY_BASE.ROOM.EXTRA_BEDS_COUNT.VALIDATIONS
											.MIN,
								},
								max: {
									value: 5,
									message:
										ACCOUNT_EDIT_PROPERTY_BASE.ROOM.EXTRA_BEDS_COUNT.VALIDATIONS
											.MAX,
								},
							})
						)}
						inputClassName={styles.input}
						label={ACCOUNT_EDIT_PROPERTY_BASE.ROOM.EXTRA_BEDS_COUNT.PLACEHOLDER}
						error={form.formState.errors?.rooms?.[roomIndex]?.extra_beds_count}
					/>
					<Field
						{...form.register(
							`rooms.${roomIndex}.area`,
							FORM_VALIDATIONS.NUMBER({
								required:
									ACCOUNT_EDIT_PROPERTY_BASE.ROOM.AREA.VALIDATIONS.REQUIRED,
								min: {
									value: 1,
									message: ACCOUNT_EDIT_PROPERTY_BASE.ROOM.AREA.VALIDATIONS.MIN,
								},
								max: {
									value: 100000,
									message: ACCOUNT_EDIT_PROPERTY_BASE.ROOM.AREA.VALIDATIONS.MAX,
								},
							})
						)}
						inputClassName={styles.input}
						label={ACCOUNT_EDIT_PROPERTY_BASE.ROOM.AREA.PLACEHOLDER}
						error={form.formState.errors?.rooms?.[roomIndex]?.area}
					/>
				</div>
				<div className={styles.subgroup}>
					<h3 className={styles.title}>Кровати</h3>
					<div className={styles.bundle}>
						{bedForm.fields.map((_, index) => (
							<div key={index} className={styles.block}>
								<span className={styles.number}>{index + 1}</span>
								<div className={styles.fields}>
									<Field
										{...form.register(
											`rooms.${roomIndex}.beds.${index}.count`,
											FORM_VALIDATIONS.NUMBER({
												required:
													ACCOUNT_EDIT_PROPERTY_BASE.ROOM.BEDS.COUNT.VALIDATIONS
														.REQUIRED,
												min: {
													value: 1,
													message:
														ACCOUNT_EDIT_PROPERTY_BASE.ROOM.BEDS.COUNT
															.VALIDATIONS.MIN,
												},
												max: {
													value: 20,
													message:
														ACCOUNT_EDIT_PROPERTY_BASE.ROOM.BEDS.COUNT
															.VALIDATIONS.MAX,
												},
											})
										)}
										inputClassName={styles.input}
										label={
											ACCOUNT_EDIT_PROPERTY_BASE.ROOM.BEDS.COUNT.PLACEHOLDER
										}
										error={
											form.formState.errors?.rooms?.[roomIndex]?.beds?.[index]
												?.count
										}
									/>
									<Controller
										name={`rooms.${roomIndex}.beds.${index}.bed`}
										control={form.control}
										render={({
											field: { value, onChange },
											fieldState: { error },
										}) => (
											<Select
												toggleClassName={styles.toggle}
												listClassName={styles.list}
												itemClassName={styles.item}
												buttonClassName={styles.button}
												options={data.beds}
												label={ACCOUNT_EDIT_PROPERTY_BASE.ROOM.BEDS.BED.LABEL}
												value={value}
												onChange={onChange}
												error={error}
											/>
										)}
										rules={FORM_VALIDATIONS.REQUIRED({
											required:
												ACCOUNT_EDIT_PROPERTY_BASE.ROOM.BEDS.BED.VALIDATIONS
													.REQUIRED,
										})}
									/>
								</div>
								{bedForm.fields.length > 1 && (
									<button
										type="button"
										className={styles.remove}
										onClick={() => bedForm.remove(index)}
									>
										<TrashIcon />
									</button>
								)}
							</div>
						))}
					</div>
					<button
						type="button"
						className={styles.add}
						onClick={() =>
							bedForm.append({
								count: '0',
								bed: null as any,
							})
						}
					>
						<ListPlusIcon />
						<span>Добавить кровать</span>
					</button>
				</div>
				<div className={styles.subgroup}>
					<h3 className={styles.title}>Удобства номера</h3>
					<ul className={styles.features}>
						{data.room_features.map((feature, index) => (
							<li key={index} className={styles.feature}>
								<Controller
									name={`rooms.${roomIndex}.features`}
									control={form.control}
									render={({ field, fieldState: { error } }) => {
										const checked = field.value?.includes(feature.value)

										return (
											<Checkbox
												className={styles.checkbox}
												inputClassName={styles.radio}
												label={feature.label}
												checked={checked}
												onChange={() => {
													if (checked) {
														field.onChange(
															field.value.filter(
																(v: string) => v !== feature.value
															)
														)
													} else {
														field.onChange([
															...(field.value || []),
															feature.value,
														])
													}
												}}
												error={error}
											/>
										)
									}}
								/>
							</li>
						))}
					</ul>
				</div>
				<div className={styles.files}>
					{files.map((file, index) => (
						<Upload
							key={index}
							className={formatClassName([styles.upload, styles.file])}
							mediaClassName={styles.media}
							error={{
								type: 'required',
								message: errors?.rooms?.[roomIndex]?.files,
							}}
							onChange={(file) => {
								const newFiles =
									form.getValues(`rooms.${roomIndex}.new_files`) || []

								newFiles.push(file)

								form.setValue(`rooms.${roomIndex}.new_files`, newFiles)
							}}
							onDelete={() => {
								const oldFiles = (
									form.getValues(`rooms.${roomIndex}.old_files`) || []
								).filter((f) => f.filename_disk !== file)
								const newFiles = (
									form.getValues(`rooms.${roomIndex}.new_files`) || []
								).filter((f) => f !== file)

								form.setValue(`rooms.${roomIndex}.old_files`, oldFiles)
								form.setValue(`rooms.${roomIndex}.new_files`, newFiles)
							}}
						>
							{file ? (
								(file as any) instanceof File ? (
									<Image
										src={URL.createObjectURL(file as any)}
										decoding="async"
										loading="lazy"
									/>
								) : (
									<Image
										{...formatFile(
											{
												filename_disk: file,
											},
											{
												width: 500,
												height: 500,
											}
										)}
										decoding="async"
										loading="lazy"
									/>
								)
							) : (
								<div className={styles.empty}>
									<span>Добавить изображение</span>
									<ListPlusIcon />
								</div>
							)}
						</Upload>
					))}
				</div>
			</div>
			{roomForm.fields.length > 1 && (
				<button
					type="button"
					className={styles.remove}
					onClick={() => roomForm.remove(roomIndex)}
				>
					<TrashIcon />
				</button>
			)}
		</div>
	)
}

export default EditPropertyRoomForm
