'use client'

import Container from '@/components/common/container/Container'
import BlogPost from '@/components/parts/blog-post/BlogPost'
import Direction from '@/components/parts/direction/Direction'
import Post from '@/components/parts/post/Post'
import Property from '@/components/parts/property/Property'
import Review from '@/components/parts/review/Review'
import { useSlider } from '@/hooks/components/elements/slider/useSlider.hook'
import type { ISlider } from '@/shared/interfaces/components/templates/slider/slider.interface'
import { formatClassName } from '@/utils/formats/class-name/format-class-name.util'
import Link from 'next/link'
import { useState, type FC, type ReactNode } from 'react'
import SliderElement from '../../elements/slider/Slider'
import SliderArrows from '../../elements/slider/arrows/SliderArrows'
import styles from './Slider.module.scss'

const Slider: FC<ISlider> = ({
	className,
	headClassName,
	headingClassName,
	itemClassName,
	container,
	button,
	slider,
}) => {
	const handle = slider?.directions?.length
		? 'directions'
		: slider?.categories?.length
		? 'categories'
		: slider?.properties?.length
		? 'properties'
		: slider.reviews?.length
		? 'reviews'
		: slider.blog_posts?.length
		? 'blog_posts'
		: 'posts'

	const items = (slider[handle] || []) as any[]

	const { ref, ...reset } = useSlider({
		perPage: 3,
		gap: 8,
		count: items.length,
	})

	const funcKey = `${handle}_func` as keyof typeof slider
	const totalCount = (slider[funcKey] as any)?.count ?? 0
	const visibleCount = items.length

	const renderSlider = (children?: ReactNode) => (
		<section className={formatClassName([styles.section, className])}>
			<Container className={styles.wrapper} size={container}>
				{(slider.slogan ||
					slider.heading ||
					slider.description ||
					items.length > 3) && (
					<div className={formatClassName([styles.head, headClassName])}>
						{(slider.slogan || items.length > 3) && (
							<div className={styles.left}>
								{slider.slogan && (
									<div className={styles.slogan}>
										<span>{slider.slogan}</span>
									</div>
								)}
								{items.length > 3 && (
									<div className={styles.arrows}>
										<SliderArrows
											prevClassName={styles.prev}
											nextClassName={styles.next}
											{...reset}
										/>
									</div>
								)}
							</div>
						)}
						{(slider.heading || slider.description) && (
							<div className={styles.right}>
								{slider.heading && (
									<h2
										className={formatClassName([
											styles.heading,
											headingClassName,
										])}
									>
										{slider.heading}
									</h2>
								)}
								{slider.description && (
									<p className={styles.description}>{slider.description}</p>
								)}
							</div>
						)}
					</div>
				)}
				{children}
				{totalCount > visibleCount && button && (
					<Link className={styles.button} href={button.href}>
						{button.label}
					</Link>
				)}
			</Container>
		</section>
	)

	if (handle === 'categories') {
		const [category, setCategory] = useState(
			slider.categories?.[0].categories_id
		)

		return renderSlider(
			<>
				<ul className={styles.tabs}>
					{slider.categories?.map(({ categories_id }) => (
						<li key={categories_id.slug}>
							{categories_id.slug === category?.slug ? (
								<div className={styles.tab}>{categories_id.name_plural}</div>
							) : (
								<button
									className={styles.tab}
									onClick={() => setCategory(categories_id)}
								>
									{categories_id.name_plural}
								</button>
							)}
						</li>
					))}
				</ul>
				<SliderElement className={styles.items} ref={ref}>
					{category?.properties.map((item, index) => {
						return (
							<Property
								key={index}
								className={formatClassName([
									styles.item,
									styles.property,
									itemClassName,
								])}
								property={item}
								price={item.prices[0].price}
							/>
						)
					})}
				</SliderElement>
			</>
		)
	}

	return renderSlider(
		<SliderElement className={styles.items} ref={ref}>
			{items.map((item, index) =>
				handle === 'directions' ? (
					<Direction
						key={index}
						className={formatClassName([
							styles.item,
							styles.direction,
							itemClassName,
						])}
						direction={item.directions_id}
					/>
				) : handle === 'properties' ? (
					<Property
						key={index}
						className={formatClassName([
							styles.item,
							styles.property,
							itemClassName,
						])}
						property={item.properties_id}
						price={item.properties_id.prices[0].price}
					/>
				) : handle === 'reviews' ? (
					<Review
						key={index}
						className={formatClassName([styles.item, itemClassName])}
						review={item}
					/>
				) : handle === 'blog_posts' ? (
					<BlogPost
						key={index}
						className={formatClassName([styles.item, itemClassName])}
						post={item}
						size="sm"
					/>
				) : (
					<Post
						key={index}
						className={formatClassName([
							styles.post,
							styles.item,
							itemClassName,
						])}
						post={item.posts_id}
					/>
				)
			)}
		</SliderElement>
	)
}

export default Slider
