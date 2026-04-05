'use client'

import { apolloClient } from '@/api/apollo/apollo.client'
import { IS_PRODUCTION } from '@/base/global/global.base'
import Toaster from '@/components/templates/toaster/Toaster'
import type { IUserIsAuthenticated } from '@/shared/interfaces/store/user/user.interface'
import { loadDevMessages, loadErrorMessages } from '@apollo/client/dev'
import { ApolloProvider } from '@apollo/client/react'
import type { PropsWithChildren } from 'react'
import UserProvider from './user/UserProvider'

if (!IS_PRODUCTION) {
	loadDevMessages()
	loadErrorMessages()
}

export default function Provider({
	children,
	isAuthenticated,
}: PropsWithChildren<IUserIsAuthenticated>) {
	return (
		<>
			<ApolloProvider client={apolloClient}>
				<UserProvider isAuthenticated={isAuthenticated} />
				{children}
			</ApolloProvider>
			<Toaster />
		</>
	)
}
