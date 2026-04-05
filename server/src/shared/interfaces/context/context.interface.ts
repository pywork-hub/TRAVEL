import type { Request, Response } from 'express'

export interface IContext {
	res: Response
	req: Request & {
		user: any
	}
}

export interface IRequest extends Request {
	user: any
}
