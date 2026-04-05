import { NO_INDEX_PAGE } from '@/base/global/global.base'
import AccountPrices from '@/components/screens/SECURE/account/prices/AccountPrices'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: '',
	...NO_INDEX_PAGE,
}

export default function AccountPricesPage() {
	return <AccountPrices />
}
