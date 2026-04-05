import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
import { PUBLIC_ROUTE } from './base/route/route.base'
import { Cookie } from './shared/enums/cookie/cookie.enum'

export function middleware(req: NextRequest) {
	const refreshToken = req.cookies.get(Cookie.REFRESH_TOKEN)?.value

	if (!refreshToken) {
		return NextResponse.redirect(new URL(PUBLIC_ROUTE.HOME, req.url))
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/account/:path*'],
}
