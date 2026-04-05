'use client'

import { IS_SERVER } from '@/base/global/global.base'
import Container from '@/components/common/container/Container'
import XIcon from '@/components/icons/other/XIcon'
import Portal from '@/components/templates/portal/Portal'
import { useOutside } from '@/hooks/helpers/outside/useOutside.hook'
import type { IClassName } from '@/shared/interfaces/common/class-name/class-name.interface'
import type { FC, PropsWithChildren } from 'react'
import {
	FacebookIcon,
	FacebookShareButton,
	TelegramIcon,
	TelegramShareButton,
	ViberIcon,
	ViberShareButton,
	VKIcon,
	VKShareButton,
	WhatsappIcon,
	WhatsappShareButton,
} from 'react-share'
import styles from './Share.module.scss'

const Share: FC<PropsWithChildren<IClassName>> = ({ className, children }) => {
	const { ref, buttonRef, isShow, toggle } = useOutside<HTMLDivElement>()

	const shareUrl = !IS_SERVER ? window.location.href : ''

	return (
		<>
			<button className={className} onClick={toggle}>
				{children}
			</button>
			{isShow && (
				<Portal>
					<Container className={styles.overlay} size="full">
						<div ref={ref} className={styles.share}>
							<div className={styles.head}>
								<h3 className={styles.heading}>Поделиться страницей</h3>
								<button
									ref={buttonRef}
									className={styles.close}
									onClick={toggle}
								>
									<XIcon />
								</button>
							</div>
							<div className={styles.networks}>
								<FacebookShareButton className={styles.network} url={shareUrl}>
									<FacebookIcon round />
								</FacebookShareButton>
								<TelegramShareButton className={styles.network} url={shareUrl}>
									<TelegramIcon round />
								</TelegramShareButton>
								<VKShareButton className={styles.network} url={shareUrl}>
									<VKIcon round />
								</VKShareButton>
								<WhatsappShareButton className={styles.network} url={shareUrl}>
									<WhatsappIcon round />
								</WhatsappShareButton>
								<ViberShareButton className={styles.network} url={shareUrl}>
									<ViberIcon round />
								</ViberShareButton>
							</div>
						</div>
					</Container>
				</Portal>
			)}
		</>
	)
}

export default Share
