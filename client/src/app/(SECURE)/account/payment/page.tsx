import { NO_INDEX_PAGE } from '@/base/global/global.base'
import AccountPayment from '@/components/screens/SECURE/account/payment/AccountPayment'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: '',
	...NO_INDEX_PAGE,
}

export default function AccountPaymentPage() {
	return <AccountPayment />
}
