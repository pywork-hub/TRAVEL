import {
	CurrentPostDocument,
	CurrentPostNodesDocument,
	CurrentPostNodesQuery,
	CurrentPostNodesQueryVariables,
	type CurrentPostQuery,
	type CurrentPostQueryVariables,
} from '@/__generated__/directus/output'
import { apolloClient } from '@/api/apollo/apollo.client'
import type { ISlug } from '@/shared/interfaces/common/param/param.interface'
import { extractRelations } from '@/utils/helpers/relations/extract-relations.util'

export const useCurrentPost = async ({ slug }: ISlug) => {
	const { data } = await apolloClient.query<
		CurrentPostQuery,
		CurrentPostQueryVariables
	>({
		query: CurrentPostDocument,
		variables: {
			slug,
		},
	})

	const post = data.posts?.[0]

	if (!post)
		return {
			post: null,
		}

	const blockIds = extractRelations(post.content.content)

	if (!blockIds.length) return { post, relations: {} }

	const now = new Date()
	const month = now.getMonth() + 1
	const year = now.getFullYear()

	const moscow = new Date(
		now.toLocaleString('en-US', { timeZone: 'Europe/Moscow' })
	)

	const { data: nodes } = await apolloClient.query<
		CurrentPostNodesQuery,
		CurrentPostNodesQueryVariables
	>({
		query: CurrentPostNodesDocument,
		variables: {
			ids: blockIds,
			month,
			year,
			now: moscow as any,
		},
	})

	const relations = Object.fromEntries(
		nodes.posts_content_nodes.map((node) => [
			node.id,
			{
				type: node.collection,
				data: node.item,
			},
		])
	)

	return {
		post,
		relations,
	}
}
