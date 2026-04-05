import { usePostsLazyQuery } from '@/__generated__/directus/output'
import { APOLLO_OPTIONS } from '@/api/apollo/options/apollo.options'
import type { IPostsHook } from '@/shared/interfaces/hooks/api/directus/post/post.interface'
import { useState } from 'react'

export const usePosts = ({ posts, count, rubric }: IPostsHook) => {
	const [page, setPage] = useState(1)

	const [catalog, setCatalog] = useState({
		posts: posts || [],
		count: count || 0,
	})

	const [getMoreMutation, { loading }] = usePostsLazyQuery({
		...APOLLO_OPTIONS,
		onCompleted: ({ posts, allPosts }) => {
			setCatalog((prev) => ({
				posts: [...prev.posts, ...posts],
				count: allPosts.length || 0,
			}))
			setPage((prev) => prev + 1)
		},
	})

	const getMore = () =>
		getMoreMutation({
			variables: {
				offset: page * 10,
				...(rubric && {
					filter: {
						rubric_id: { slug: { _eq: rubric } },
					},
				}),
			} as any,
		})

	return {
		catalog,
		isLoading: loading,
		getMore,
	}
}
