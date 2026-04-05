export const initializeYmaps = (): Promise<any> =>
	new Promise((resolve) => {
		const check = () => {
			if ((window as any).ymaps) {
				;(window as any).ymaps.ready(() => resolve((window as any).ymaps))
			} else {
				setTimeout(check, 50)
			}
		}
		check()
	})
