import { NO_INDEX_PAGE } from '@/base/global/global.base'
import AccountReviews from '@/components/screens/SECURE/account/reviews/AccountReviews'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	title: '',
	...NO_INDEX_PAGE,
}

export default function AccountReviewsPage() {
	return <AccountReviews />
}
