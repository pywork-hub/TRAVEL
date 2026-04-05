import { PUBLIC_ROUTE } from '@/base/route/route.base'
import LogoIcon from '@/components/icons/branding/LogoIcon'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import Link from 'next/link'
import type { FC } from 'react'

const Logo: FC<IClassName> = ({ className }) => {
	return (
		<Link className={className} href={PUBLIC_ROUTE.HOME}>
			<LogoIcon />
		</Link>
	)
}

export default Logo
