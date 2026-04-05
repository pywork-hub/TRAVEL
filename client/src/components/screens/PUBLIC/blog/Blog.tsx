import type { IBlogPage } from '@/shared/interfaces/api/directus/page/page.interface'
import type { FC } from 'react'
import BlogBreadcrumb from './breadcrumb/BlogBreadcrumb'
import BlogPosts from './posts/BlogPosts'
import BlogRubrics from './rubrics/BlogRubrics'

const Blog: FC<IBlogPage> = ({ page, rubric }) => {
	return (
		<>
			<BlogBreadcrumb rubric={rubric} />
			<BlogRubrics rubrics={page.rubrics} rubric={rubric} />
			<BlogPosts posts={page.posts || []} count={page.allPosts.length || 0} />
		</>
	)
}

export default Blog
