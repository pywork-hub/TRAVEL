import { BadRequestException, Injectable } from '@nestjs/common'
import FormData from 'form-data'
import type { FileUpload } from 'graphql-upload-ts'
import fetch from 'node-fetch'

@Injectable()
export class DirectusService {
	async uploadFile(file: FileUpload, folderId: string) {
		try {
			const { createReadStream, filename, mimetype } = await file

			const stream = createReadStream()

			const form = new FormData()

			form.append('folder', folderId)
			form.append('file', stream, { filename, contentType: mimetype })

			const response = await fetch(`${process.env.DIRECTUS_APP_URL}/files`, {
				method: 'POST',
				headers: {
					Authorization: `Bearer ${process.env.DIRECTUS_TOKEN}`,
				},
				body: form,
			})

			const data = await response.json()

			return data.data.id as string
		} catch (error) {
			console.log(error)
			throw new BadRequestException('Ошибка загрузки файла в Directus.')
		}
	}

	async deleteFile(id: string) {
		try {
			if (!id) return

			const res = await fetch(`${process.env.DIRECTUS_APP_URL}/files/${id}`, {
				method: 'DELETE',
				headers: {
					Authorization: `Bearer ${process.env.DIRECTUS_TOKEN}`,
				},
			})
		} catch (error) {
			throw new BadRequestException('Ошибка удалении файла в Directus.')
		}
	}
}
