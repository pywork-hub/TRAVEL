import { IS_SERVER } from '@/base/global/global.base'
import { ApolloClient, InMemoryCache } from '@apollo/client'
import { apolloLinks } from './links/apollo-links.api'
import { APOLLO_OPTIONS } from './options/apollo.options'

export const apolloClient = new ApolloClient({
	link: apolloLinks,
	defaultOptions: {
		query: APOLLO_OPTIONS,
	},
	cache: new InMemoryCache({ addTypename: false }),
	ssrMode: IS_SERVER,
	credentials: 'include',
})
