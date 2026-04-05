import {
	ACCOUNT_EDIT_PROPERTY_ACCEPT_ANIMALS,
	ACCOUNT_EDIT_PROPERTY_ACCEPT_CHILDREN,
	ACCOUNT_EDIT_PROPERTY_ACCEPT_SMOKING,
	ACCOUNT_EDIT_PROPERTY_BASE,
	ACCOUNT_EDIT_PROPERTY_TIMES,
} from '@/base/content/account/account-properties.base'
import Container from '@/components/common/container/Container'
import Image from '@/components/common/image/Image'
import Checkbox from '@/components/elements/form/checkbox/Checkbox'
import Field from '@/components/elements/form/field/Field'
import Select from '@/components/elements/form/select/Select'
import Textarea from '@/components/elements/form/textarea/Textarea'
import Upload from '@/components/elements/form/upload/Upload'
import Loader from '@/components/elements/loader/Loader'
import ListPlusIcon from '@/components/icons/other/ListPlusIcon'
import TrashIcon from '@/components/icons/other/TrashIcon'
import XIcon from '@/components/icons/other/XIcon'
import type { IEditPropertyForm } from '@/shared/interfaces/components/templates/form/form.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import { formatFile } from '@/utils/formats/file/format-file.util'
import { isUrl } from '@/utils/helpers/is-url/is-url.util'
import { FORM_VALIDATIONS } from '@/validations/form/form.validations'
import type { FC } from 'react'
import { Controller } from 'react-hook-form'
import Portal from '../../portal/Portal'
import styles from './EditPropertyForm.module.scss'
import EditPropertyRoomForm from './room/EditPropertyRoomForm'

const EditPropertyForm: FC<IEditPropertyForm> = ({
	errors,
	data,
	state,
	location,
	form,
	accordionForm,
	roomForm,
	media,
}) => {
	return (
		<Portal>
			<Container className={styles.overlay} size="full">
				<div ref={state.ref} className={styles.box}>
					<div className={styles.head}>
						<h3 className={styles.heading}>Редактирование объекта</h3>
						<button
							ref={state.buttonRef}
							className={styles.close}
							onClick={state.toggle}
						>
							<XIcon />
						</button>
					</div>
					{form.isQueryLoading ? (
						<div className={styles.query}>
							<Loader className={styles.loader} />
						</div>
					) : (
						<form
							className={styles.form}
							onSubmit={form.handleSubmit(form.onSubmit)}
						>
							<div className={styles.group}>
								<h3 className={styles.title}>SEO</h3>
								<div className={styles.fields}>
									<Field
										{...form.register(
											'seo.title',
											FORM_VALIDATIONS.REQUIRED({
												required:
													ACCOUNT_EDIT_PROPERTY_BASE.SEO.TITLE.VALIDATIONS
														.REQUIRED,
											})
										)}
										inputClassName={styles.input}
										label={ACCOUNT_EDIT_PROPERTY_BASE.SEO.TITLE.PLACEHOLDER}
										error={form.formState.errors.seo?.title}
									/>
									<Textarea
										{...form.register(
											'seo.description',
											FORM_VALIDATIONS.LENGTH({
												required:
													ACCOUNT_EDIT_PROPERTY_BASE.SEO.DESCRIPTION.VALIDATIONS
														.REQUIRED,
												minLength: {
													value: 80,
													message:
														ACCOUNT_EDIT_PROPERTY_BASE.SEO.DESCRIPTION
															.VALIDATIONS.MIN_LENGTH,
												},
												maxLength: {
													value: 160,
													message:
														ACCOUNT_EDIT_PROPERTY_BASE.SEO.DESCRIPTION
															.VALIDATIONS.MAX_LENGTH,
												},
											})
										)}
										inputClassName={styles.textarea}
										label={
											ACCOUNT_EDIT_PROPERTY_BASE.SEO.DESCRIPTION.PLACEHOLDER
										}
										error={form.formState.errors.seo?.description}
									/>
								</div>
							</div>
							<div className={styles.group}>
								<h3 className={styles.title}>Общие настройки</h3>
								<div className={styles.fields}>
									<div className={styles.row}>
										<Field
											{...form.register(
												'name',
												FORM_VALIDATIONS.REQUIRED({
													required:
														ACCOUNT_EDIT_PROPERTY_BASE.NAME.VALIDATIONS
															.REQUIRED,
												})
											)}
											inputClassName={styles.input}
											label={ACCOUNT_EDIT_PROPERTY_BASE.NAME.PLACEHOLDER}
											error={form.formState.errors.name}
										/>
										<div className={styles.location}>
											<Field
												{...form.register('location')}
												inputClassName={formatClassName([
													styles.input,
													location.suggestions.length > 0 && styles.suggested,
												])}
												label={ACCOUNT_EDIT_PROPERTY_BASE.LOCATION.PLACEHOLDER}
												error={{
													type: 'required',
													message: errors.location,
												}}
												onChange={(e) =>
													location.handleLocation(e.target.value)
												}
												value={location.query}
											/>
											{location.suggestions.length > 0 && (
												<ul className={styles.locations}>
													{location.suggestions.map((loc, idx) => (
														<li key={idx} className={styles.item}>
															<button
																type="button"
																className={styles.button}
																onClick={() => location.onLocation(loc)}
															>
																{loc}
															</button>
														</li>
													))}
												</ul>
											)}
										</div>
									</div>
									<div className={styles.row}>
										<Controller
											name="category"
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
													options={data.categories}
													label={ACCOUNT_EDIT_PROPERTY_BASE.CATEGORY.LABEL}
													value={value}
													onChange={onChange}
													error={error}
												/>
											)}
											rules={FORM_VALIDATIONS.REQUIRED({
												required:
													ACCOUNT_EDIT_PROPERTY_BASE.CATEGORY.VALIDATIONS
														.REQUIRED,
											})}
										/>
										<Controller
											name="direction"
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
													options={data.directions}
													label={ACCOUNT_EDIT_PROPERTY_BASE.DIRECTION.LABEL}
													value={value}
													onChange={onChange}
													error={error}
												/>
											)}
											rules={FORM_VALIDATIONS.REQUIRED({
												required:
													ACCOUNT_EDIT_PROPERTY_BASE.DIRECTION.VALIDATIONS
														.REQUIRED,
											})}
										/>
									</div>
									<div className={styles.row}>
										<Controller
											name="arrival"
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
													options={ACCOUNT_EDIT_PROPERTY_TIMES}
													label={ACCOUNT_EDIT_PROPERTY_BASE.ARRIVAL.LABEL}
													value={value}
													onChange={onChange}
													error={error}
												/>
											)}
											rules={FORM_VALIDATIONS.REQUIRED({
												required:
													ACCOUNT_EDIT_PROPERTY_BASE.ARRIVAL.VALIDATIONS
														.REQUIRED,
											})}
										/>
										<Controller
											name="departure"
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
													options={ACCOUNT_EDIT_PROPERTY_TIMES}
													label={ACCOUNT_EDIT_PROPERTY_BASE.DEPARTURE.LABEL}
													value={value}
													onChange={onChange}
													error={error}
												/>
											)}
											rules={FORM_VALIDATIONS.REQUIRED({
												required:
													ACCOUNT_EDIT_PROPERTY_BASE.DEPARTURE.VALIDATIONS
														.REQUIRED,
											})}
										/>
										<Controller
											name="accept_children"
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
													options={ACCOUNT_EDIT_PROPERTY_ACCEPT_CHILDREN}
													label={
														ACCOUNT_EDIT_PROPERTY_BASE.ACCEPT_CHILDREN.LABEL
													}
													value={value}
													onChange={onChange}
													error={error}
												/>
											)}
											rules={FORM_VALIDATIONS.REQUIRED({
												required:
													ACCOUNT_EDIT_PROPERTY_BASE.ACCEPT_CHILDREN.VALIDATIONS
														.REQUIRED,
											})}
										/>
									</div>
									<div className={styles.row}>
										<Controller
											name="accept_animals"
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
													options={ACCOUNT_EDIT_PROPERTY_ACCEPT_ANIMALS}
													label={
														ACCOUNT_EDIT_PROPERTY_BASE.ACCEPT_ANIMALS.LABEL
													}
													value={value}
													onChange={onChange}
													error={error}
												/>
											)}
											rules={FORM_VALIDATIONS.REQUIRED({
												required:
													ACCOUNT_EDIT_PROPERTY_BASE.ACCEPT_ANIMALS.VALIDATIONS
														.REQUIRED,
											})}
										/>
										<Controller
											name="accept_smoking"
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
													options={ACCOUNT_EDIT_PROPERTY_ACCEPT_SMOKING}
													label={
														ACCOUNT_EDIT_PROPERTY_BASE.ACCEPT_SMOKING.LABEL
													}
													value={value}
													onChange={onChange}
													error={error}
												/>
											)}
											rules={FORM_VALIDATIONS.REQUIRED({
												required:
													ACCOUNT_EDIT_PROPERTY_BASE.ACCEPT_SMOKING.VALIDATIONS
														.REQUIRED,
											})}
										/>
										<Field
											{...form.register('prepayment')}
											inputClassName={styles.input}
											label={ACCOUNT_EDIT_PROPERTY_BASE.PREPAYMENT.PLACEHOLDER}
											error={form.formState.errors.prepayment}
										/>
									</div>
									<div className={styles.row}>
										<Textarea
											{...form.register(
												'description',
												FORM_VALIDATIONS.LENGTH({
													required:
														ACCOUNT_EDIT_PROPERTY_BASE.DESCRIPTION.VALIDATIONS
															.REQUIRED,
													minLength: {
														value: 100,
														message:
															ACCOUNT_EDIT_PROPERTY_BASE.DESCRIPTION.VALIDATIONS
																.MIN_LENGTH,
													},
													maxLength: {
														value: 300,
														message:
															ACCOUNT_EDIT_PROPERTY_BASE.DESCRIPTION.VALIDATIONS
																.MAX_LENGTH,
													},
												})
											)}
											inputClassName={styles.textarea}
											label={ACCOUNT_EDIT_PROPERTY_BASE.DESCRIPTION.PLACEHOLDER}
											error={form.formState.errors.description}
										/>
										<Textarea
											{...form.register(
												'cancellation_policy',
												FORM_VALIDATIONS.LENGTH({
													minLength: {
														value: 50,
														message:
															ACCOUNT_EDIT_PROPERTY_BASE.CANCELLATION_POLICY
																.VALIDATIONS.MIN_LENGTH,
													},
													maxLength: {
														value: 300,
														message:
															ACCOUNT_EDIT_PROPERTY_BASE.CANCELLATION_POLICY
																.VALIDATIONS.MAX_LENGTH,
													},
												})
											)}
											inputClassName={styles.textarea}
											label={
												ACCOUNT_EDIT_PROPERTY_BASE.CANCELLATION_POLICY
													.PLACEHOLDER
											}
											error={form.formState.errors.cancellation_policy}
										/>
									</div>
									<div className={styles.images}>
										<Upload
											className={formatClassName([
												styles.upload,
												styles.poster,
											])}
											mediaClassName={styles.media}
											error={{
												type: 'required',
												message: errors.poster,
											}}
											onChange={(file) => form.setValue(`new_poster`, file)}
											onDelete={() => {
												form.setValue('old_poster', undefined)
												form.setValue('new_poster', undefined)
											}}
										>
											{media.poster ? (
												isUrl(media.poster) ? (
													<Image
														src={media.poster}
														decoding="async"
														loading="lazy"
													/>
												) : (
													<Image
														{...formatFile(
															{
																filename_disk: media.poster,
															},
															{
																width: 500,
																height: 600,
															}
														)}
														decoding="async"
														loading="lazy"
													/>
												)
											) : (
												<div className={styles.empty}>
													<span>Добавить постер</span>
													<ListPlusIcon />
												</div>
											)}
										</Upload>
										<Upload
											className={formatClassName([
												styles.upload,
												styles.banner,
											])}
											mediaClassName={styles.media}
											error={{
												type: 'required',
												message: errors.banner,
											}}
											onChange={(file) => form.setValue(`new_banner`, file)}
											onDelete={() => {
												form.setValue('old_banner', undefined)
												form.setValue('new_banner', undefined)
											}}
										>
											{media.banner ? (
												isUrl(media.banner) ? (
													<Image
														src={media.banner}
														decoding="async"
														loading="lazy"
													/>
												) : (
													<Image
														{...formatFile(
															{
																filename_disk: media.banner,
															},
															{
																width: 1200,
																height: 600,
															}
														)}
														decoding="async"
														loading="lazy"
													/>
												)
											) : (
												<div className={styles.empty}>
													<span>Добавить баннер</span>
													<ListPlusIcon />
												</div>
											)}
										</Upload>
									</div>
									<div className={styles.files}>
										{media.files?.map((file, index) => (
											<Upload
												key={index}
												className={formatClassName([
													styles.upload,
													styles.file,
												])}
												mediaClassName={styles.media}
												error={{
													type: 'required',
													message: errors.files,
												}}
												onChange={(file) => {
													const newFiles = form.getValues(`new_files`) || []

													newFiles.push(file)

													form.setValue(`new_files`, newFiles)
												}}
												onDelete={() => {
													const oldFiles = (
														form.getValues(`old_files`) || []
													).filter((f) => f.filename_disk !== file)
													const newFiles = (
														form.getValues(`new_files`) || []
													).filter((f) => f !== file)

													form.setValue(`old_files`, oldFiles)
													form.setValue(`new_files`, newFiles)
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
							</div>
							<div className={styles.group}>
								<h3 className={styles.title}>Удобства обекта</h3>
								<ul className={styles.features}>
									{data.property_features.map((feature, index) => (
										<li key={index} className={styles.feature}>
											<Controller
												name="features"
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
							<div className={styles.group}>
								<h3 className={styles.title}>Номера</h3>
								<div className={styles.bundle}>
									{roomForm.fields.map((_, roomIndex) => (
										<EditPropertyRoomForm
											key={roomIndex}
											errors={errors}
											form={form}
											roomForm={roomForm}
											roomIndex={roomIndex}
											data={data}
										/>
									))}
								</div>
								<button
									type="button"
									className={styles.add}
									onClick={() =>
										roomForm.append({
											name: '',
											guests_count: '0',
											rooms_count: '0',
											extra_beds_count: '0',
											area: '0',
											beds: [
												{
													count: '0',
													bed: null as any,
												},
											],
											features: [],
										})
									}
								>
									<ListPlusIcon />
									<span>Добавить номер</span>
								</button>
							</div>
							<div className={styles.group}>
								<h3 className={styles.title}>Вопрос-Ответ</h3>
								<div className={styles.bundle}>
									{accordionForm.fields.map((_, index) => (
										<div key={index} className={styles.block}>
											<span className={styles.number}>{index + 1}</span>
											<div className={styles.fields}>
												<Field
													{...form.register(
														`accordions.${index}.heading`,
														FORM_VALIDATIONS.REQUIRED({
															required:
																ACCOUNT_EDIT_PROPERTY_BASE.ACCORDION.HEADING
																	.VALIDATIONS.REQUIRED,
														})
													)}
													inputClassName={styles.input}
													label={
														ACCOUNT_EDIT_PROPERTY_BASE.ACCORDION.HEADING
															.PLACEHOLDER
													}
													error={
														form.formState.errors.accordions?.[index]?.heading
													}
												/>
												<Textarea
													{...form.register(
														`accordions.${index}.description`,
														FORM_VALIDATIONS.LENGTH({
															required:
																ACCOUNT_EDIT_PROPERTY_BASE.ACCORDION.DESCRIPTION
																	.VALIDATIONS.REQUIRED,
															minLength: {
																value: 50,
																message:
																	ACCOUNT_EDIT_PROPERTY_BASE.ACCORDION
																		.DESCRIPTION.VALIDATIONS.MIN_LENGTH,
															},
															maxLength: {
																value: 300,
																message:
																	ACCOUNT_EDIT_PROPERTY_BASE.ACCORDION
																		.DESCRIPTION.VALIDATIONS.MAX_LENGTH,
															},
														})
													)}
													inputClassName={styles.textarea}
													label={
														ACCOUNT_EDIT_PROPERTY_BASE.ACCORDION.DESCRIPTION
															.PLACEHOLDER
													}
													error={
														form.formState.errors.accordions?.[index]
															?.description
													}
												/>
											</div>
											<button
												type="button"
												className={styles.remove}
												onClick={() => accordionForm.remove(index)}
											>
												<TrashIcon />
											</button>
										</div>
									))}
								</div>
								<button
									type="button"
									className={styles.add}
									onClick={() =>
										accordionForm.append({
											heading: '',
											description: '',
										})
									}
								>
									<ListPlusIcon />
									<span>Добавить аккордеон</span>
								</button>
							</div>
							{form.isMutationLoading ? (
								<div className={styles.submit}>
									<Loader className={styles.loader} />
								</div>
							) : (
								<button className={styles.submit} onClick={form.onClick}>
									Сохранить
								</button>
							)}
						</form>
					)}
				</div>
			</Container>
		</Portal>
	)
}

export default EditPropertyForm
