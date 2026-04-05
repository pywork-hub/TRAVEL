import { NO_INDEX_PAGE } from '@/base/global/global.base'
import AccountDashboard from '@/components/screens/SECURE/account/dashboard/AccountDashboard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: '',
	...NO_INDEX_PAGE,
}

export default function AccountDashboardPage() {
	return <AccountDashboard />
}
