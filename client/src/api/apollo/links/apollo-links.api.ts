import { IS_SERVER } from '@/base/global/global.base'
import { ApolloLink, HttpLink, from } from '@apollo/client'
import { onError } from '@apollo/client/link/error'
import { removeTypenameFromVariables } from '@apollo/client/link/remove-typename'
import createUploadLink from 'apollo-upload-client/public/createUploadLink.js'
import toast from 'react-hot-toast'

const removeTypenameLink = removeTypenameFromVariables()

export const errorLink = onError(({ graphQLErrors }) => {
	if (!IS_SERVER) {
		graphQLErrors?.forEach(({ message }) => {
			if (message) toast.error(message)
		})
	}
})

const directusHttpLink = new HttpLink({
	uri: process.env.DIRECTUS_GRAPHQL_URL,
})

const uploadLink = createUploadLink({
	uri: process.env.SERVER_GRAPHQL_URL,
	credentials: 'include',
	headers: {
		'apollo-require-preflight': 'true',
	},
})

const queries = [
	'homepage',
	'homepageseo',
	'currentproperty',
	'currentpropertyseo',
	'currentdirection',
	'currentdirectionseo',
	'reviews',
	'rooms',
	'direction',
	'searchdirections',
	'properties',
	'blogpage',
	'blogpageseo',
	'currentrubric',
	'currentrubricseo',
	'posts',
	'currentpost',
	'currentpostseo',
	'currentpostnodes',
	'prices',
	'accountdashboard',
	'accountrequests',
	'accountreviews',
	'accountprices',
	'accountpayment',
	'views',
	'favoriteproperties',
]

const chooseLink = ApolloLink.split(
	(operation) => {
		const name = operation.operationName?.toLowerCase() || ''

		return queries.includes(name)
	},
	directusHttpLink,
	uploadLink as any
)

export const apolloLinks = from([removeTypenameLink, errorLink, chooseLink])
