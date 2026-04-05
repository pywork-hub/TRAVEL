import { Injectable } from '@nestjs/common'
import { exec } from 'child_process'
import { PrismaService } from 'src/prisma/prisma.service'
import { promisify } from 'util'

const execAsync = promisify(exec)

@Injectable()
export class HostingService {
	constructor(private readonly prisma: PrismaService) {}

	private readonly API_URL = 'https://api.beget.com/api'

	private getParams(group: string, method: string, input?: string) {
		return `${this.API_URL}/${group}/${method}?login=${process.env.BEGET_USER}&passwd=${process.env.BEGET_PASSWORD}&output_format=json${input ? `&${input}&&input_format=json` : ''}`
	}

	async getDomains() {
		try {
			const result = await this.request(this.getParams('domain', 'getList'))

			return JSON.stringify(result)
		} catch (error) {
			return error
		}
	}

	async createSubdomain(subdomain: string) {
		const inputData = {
			subdomain,
			domain_id: Number(process.env.BEGET_DOMAIN_ID),
		}
		const encodedData = encodeURIComponent(JSON.stringify(inputData))

		const response = (await this.request(
			this.getParams(
				'domain',
				'addSubdomainVirtual',
				`input_data=${encodedData}`
			)
		)) as any

		const fqdn1 = `${subdomain}.${process.env.DOMAIN}`
		const fqdn2 = `www.${subdomain}.${process.env.DOMAIN}`

		const records = {
			A: [
				{
					priority: 10,
					value: process.env.BEGET_HOST,
				},
			],
			MX: [
				{
					priority: 10,
					value: 'mx1.beget.ru',
				},
				{
					priority: 20,
					value: 'mx2.beget.ru',
				},
			],
			TXT: [
				{
					priority: 10,
					value: 'v=spf1 redirect=beget.com',
				},
			],
		}

		const recordsInputData = (fqdn: string) =>
			encodeURIComponent(
				JSON.stringify({
					fqdn,
					records,
				})
			)

		await this.request(
			this.getParams(
				'dns',
				'changeRecords',
				`input_data=${recordsInputData(fqdn1)}`
			)
		)

		await this.request(
			this.getParams(
				'dns',
				'changeRecords',
				`input_data=${recordsInputData(fqdn2)}`
			)
		)

		// await this.waitForDns(fqdn1, process.env.BEGET_HOST as string)
		// await this.waitForDns(fqdn2, process.env.BEGET_HOST as string)

		// const cmd = `sudo certbot --nginx -d ${fqdn1} -d ${fqdn2} --non-interactive --agree-tos --email ${process.env.ADMIN_EMAIL}`
		// await execAsync(cmd)
		// console.log(`SSL certificate generated for ${fqdn1} and ${fqdn2}`)

		return String(response.answer.result)
	}

	async deleteSubdomain(subdomainId: string) {
		const website = await this.prisma.websites.findFirst({
			where: {
				subdomain_id: subdomainId,
			},
			select: {
				subdomain: true,
			},
		})

		if (!website || !website.subdomain) {
			return
		}

		const inputData = { id: subdomainId }
		const encodedData = encodeURIComponent(JSON.stringify(inputData))

		const response = (await this.request(
			this.getParams('domain', 'deleteSubdomain', `input_data=${encodedData}`)
		)) as any

		// try {
		// 	const fqdn1 = `${website.subdomain}.${process.env.DOMAIN}`
		// 	const fqdn2 = `www.${website.subdomain}.${process.env.DOMAIN}`
		// 	const cmd = `sudo certbot delete --cert-name ${fqdn1} --non-interactive`
		// 	await execAsync(cmd)
		// 	console.log(`Certbot certificates deleted for ${fqdn1} and ${fqdn2}`)
		// } catch (err) {
		// 	console.error('Failed to delete SSL certificates:', err)
		// }

		return response.answer.result
	}

	private async request(url: string) {
		console.log(url)
		const res = await fetch(url, {
			method: 'GET',
		})

		const text = await res.text()
		console.log('BEGET RESPONSE:', text)

		try {
			const data = JSON.parse(text)
			if (data.status !== 'success') {
				throw new Error(`Beget API error: ${JSON.stringify(data)}`)
			}
			return data
		} catch (e) {
			throw new Error(`Failed to parse Beget API response: ${text}`)
		}
	}

	// async waitForDns(fqdn: string, ip: string, timeout = 120000) {
	// 	const start = Date.now()
	// 	while (Date.now() - start < timeout) {
	// 		try {
	// 			const addresses = await dns.resolve4(fqdn)
	// 			if (addresses.includes(ip)) return true
	// 		} catch (err) {}
	// 		await new Promise((r) => setTimeout(r, 5000))
	// 	}
	// 	throw new Error(`DNS ${fqdn} did not propagate within ${timeout / 1000}s`)
	// }
}
