'use client'

import { IS_SERVER } from '@/base/global/global.base'
import type { FC } from 'react'
import {
	OKIcon,
	OKShareButton,
	TelegramIcon,
	TelegramShareButton,
	ViberIcon,
	ViberShareButton,
	VKIcon,
	VKShareButton,
	WhatsappIcon,
	WhatsappShareButton,
} from 'react-share'
import styles from './PostContentShare.module.scss'

const PostContentShare: FC = () => {
	const shareUrl = !IS_SERVER ? window.location.href : ''

	return (
		<div className={styles.share}>
			<h4 className={styles.heading}>Поделиться:</h4>
			<div className={styles.networks}>
				<VKShareButton className={styles.network} url={shareUrl}>
					<VKIcon round />
				</VKShareButton>
				<OKShareButton className={styles.network} url={shareUrl}>
					<OKIcon round />
				</OKShareButton>
				<TelegramShareButton className={styles.network} url={shareUrl}>
					<TelegramIcon round />
				</TelegramShareButton>
				<WhatsappShareButton className={styles.network} url={shareUrl}>
					<WhatsappIcon round />
				</WhatsappShareButton>
				<ViberShareButton className={styles.network} url={shareUrl}>
					<ViberIcon round />
				</ViberShareButton>
			</div>
		</div>
	)
}

export default PostContentShare
