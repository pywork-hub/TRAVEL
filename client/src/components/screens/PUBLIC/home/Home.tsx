import { PUBLIC_ROUTE } from '@/base/route/route.base'
import Slider from '@/components/templates/slider/Slider'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import type { FC } from 'react'
import HomeAbout from './about/HomeAbout'
import HomeAdvantages from './advantages/HomeAdvantages'
import HomeHero from './hero/HomeHero'
import styles from './Home.module.scss'
import HomeNetworks from './networks/HomeNetworks'

const Home: FC<IHomePage> = ({ page }) => {
	return (
		<>
			<HomeHero page={page} />
			<HomeAdvantages />
			{page.home_directions?.directions?.length > 0 && (
				<Slider
					className={styles.section}
					headClassName={styles.head}
					headingClassName={styles.heading}
					slider={page.home_directions}
					button={{
						label: `Смотреть еще ${page.home_directions.directions_func.count} направлений`,
						href: PUBLIC_ROUTE.CATALOG,
					}}
				/>
			)}
			{page.home_categories?.categories?.length > 0 && (
				<Slider
					className={styles.section}
					headClassName={styles.head}
					headingClassName={styles.heading}
					slider={page.home_categories}
					button={{
						label: `Смотреть еще ${page.home_directions.directions_func.count} варианта`,
						href: PUBLIC_ROUTE.CATALOG,
					}}
				/>
			)}
			<HomeAbout className={styles.section} />
			{page.home_posts?.posts?.length > 0 && (
				<Slider
					className={styles.section}
					headClassName={styles.head}
					headingClassName={styles.heading}
					slider={page.home_posts}
					button={{
						label: 'Смотреть больше',
						href: PUBLIC_ROUTE.BLOG.EXPLORE,
					}}
				/>
			)}
			<HomeNetworks className={styles.section} />
		</>
	)
}

export default Home
