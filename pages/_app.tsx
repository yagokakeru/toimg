import type { AppProps } from 'next/app'
import localfont from 'next/font/local'
import { Provider } from 'jotai'

import 'the-new-css-reset/css/reset.css'
import '@/styles/globals.scss'

const LINESeedJPBd = localfont({
	src: [
		{
			path: '../public/fonts/LINESeedJP_TTF_Bd.ttf',
			weight: '700',
			style: 'normal',
		},
		{
			path: '../public/fonts/LINESeedJP_TTF_Rg.ttf',
			weight: '500',
			style: 'normal',
		}
	],
})

export default function App({ Component, pageProps }: AppProps) {
    return (
		<>
			<main className={LINESeedJPBd.className}>
				<Provider>
					<Component {...pageProps} />
				</Provider>
			</main>
		</>
	)
}
