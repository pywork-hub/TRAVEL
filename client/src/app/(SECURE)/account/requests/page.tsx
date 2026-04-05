import { NO_INDEX_PAGE } from '@/base/global/global.base'
import AccountRequests from '@/components/screens/SECURE/account/requests/AccountRequests'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: '',
	...NO_INDEX_PAGE,
}

export default function AccountRequestsPage() {
	return <AccountRequests />
}
