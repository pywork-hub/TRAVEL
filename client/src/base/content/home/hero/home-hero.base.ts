import CalendarCheckIcon from '@/components/icons/other/CalendarCheckIcon'
import CalendarXIcon from '@/components/icons/other/CalendarXIcon'
import SearchIcon from '@/components/icons/other/SearchIcon'
import UserIcon from '@/components/icons/other/UserIcon'

export const HOME_HERO_BASE = [
	{
		type: 'searchTerm',
		icon: SearchIcon,
		placeholder: 'Искать курорт или отель',
	},
	{
		type: 'entry',
		icon: CalendarCheckIcon,
		placeholder: 'Заезд',
	},
	{
		type: 'departure',
		icon: CalendarXIcon,
		placeholder: 'Выезд',
	},
	{
		type: 'quantity',
		icon: UserIcon,
		placeholder: 'Количество гостей',
	},
]
