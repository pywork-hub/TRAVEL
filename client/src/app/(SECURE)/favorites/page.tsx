import { NO_INDEX_PAGE } from '@/base/global/global.base'
import type { Metadata } from 'next'
import Favorites from '../../../components/screens/SECURE/favorites/Favorites'

export const metadata: Metadata = {
	title: '',
	...NO_INDEX_PAGE,
}

export default function FavoritesPage() {
	return <Favorites />
}
