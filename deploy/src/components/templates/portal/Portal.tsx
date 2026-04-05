'use client'

import { usePortal } from '@/hooks/components/templates/portal/usePortal.hook'
import type { FC, PropsWithChildren } from 'react'
import ReactDOM from 'react-dom'

const Portal: FC<PropsWithChildren> = ({ children }) => {
	const { portal } = usePortal()

	if (!portal) return null

	return ReactDOM.createPortal(children, portal)
}

export default Portal
