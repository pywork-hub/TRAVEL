'use client'

import Footer from '@/components/layout/footer/Footer'
import Header from '@/components/layout/header/Header'
import { useCreateView } from '@/hooks/api/directus/view/useCreateView.hook'
import type { IHomePage } from '@/shared/interfaces/api/directus/page/page.interface'
import type { FC } from 'react'
import HomeCatalog from './catalog/HomeCatalog'
import HomeDescription from './description/HomeDescription'
import HomeFaq from './faq/HomeFaq'
import HomeFeatures from './features/HomeFeatures'
import HomeGallery from './gallery/HomeGallery'
import HomeHero from './hero/HomeHero'
import styles from './Home.module.scss'
import HomeMap from './map/HomeMap'
import HomePrices from './prices/HomePrices'
import HomeRules from './rules/HomeRules'

const Home: FC<IHomePage> = ({ subdomain, page }) => {
	useCreateView({ page, subdomain })

	return (
		<>
			<Header page={page} />
			<main>
				<HomeHero subdomain={subdomain} page={page} />
				<HomeGallery className={styles.section} page={page} />
				<HomeCatalog
					className={styles.section}
					subdomain={subdomain}
					page={page}
				/>
				<HomePrices className={styles.section} page={page} />
				<HomeDescription className={styles.section} page={page} />
				<HomeFeatures className={styles.section} page={page} />
				<HomeRules className={styles.section} page={page} />
				<HomeMap className={styles.section} page={page} />
				<HomeFaq className={styles.section} page={page} />
			</main>
			<Footer page={page} />
			<div id="portal" />
		</>
	)
}

export default Home
