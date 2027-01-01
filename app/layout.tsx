import type { Metadata } from 'next'
import { GoogleTagManager } from '@next/third-parties/google'
import localFont from 'next/font/local'
import { Provider } from 'jotai'
import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import 'the-new-css-reset/css/reset.css'
import '@/styles/globals.scss'

const gmtId = process.env.GMT_ID

// Font
const LINESeedJPBd = localFont({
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

// metadata
export const metadata: Metadata = {
    metadataBase: new URL('https://toimg.kakechimaru.com'),
    title: {
        template: 'toimg - %s',
        default: 'toimg',
    },
    description: 'シンプルで使いやすい画像変換ツール',
    // 本番環境以外は検索エンジンに登録させない（NODE_ENVはテスト環境でもproductionになるため使わない）
    robots: process.env.NEXT_PUBLIC_APP_ENV !== 'production' ? { index: false, follow: false } : undefined,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
        {gmtId && <GoogleTagManager gtmId={gmtId} />}
        <body className={LINESeedJPBd.className}>
            <Header />
            <main>
                <Provider>{children}</Provider>
            </main>
            <Footer />
        </body>
    </html>
  )
}