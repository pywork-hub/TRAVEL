import { IS_PRODUCTION } from 'src/base/global/global.base'

export const getGraphQLConfig = () => ({
	path: '/api/mygraphql',
	introspection: true,
	playground: !IS_PRODUCTION,
	autoSchemaFile: `${process.cwd()}/src/schema/schema.gql`,
	sortSchema: true,
	context: ({ req, res }) => ({ req, res }),
	formatError: (initialError) => {
		let message = initialError?.message
		const extensions = initialError?.extensions
		const originalError = extensions?.originalError

		let status = 400

		if (originalError) {
			message = originalError.message
			status = originalError?.statusCode || 400
		} else {
			status = extensions?.exception?.status || 400
		}

		return { message, status }
	},
})
