import '@/styles/globals.scss'
import type { AppProps } from 'next/app'
import localfont from '@next/font/local'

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
		<main className={LINESeedJPBd.className}>
			<Component {...pageProps} />
		</main>
	)
}
