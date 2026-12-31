// Component
import Head from 'next/head'

interface MetaData {
    pageName?: string
    pagePath: string
}

export default function Headmeta({pageName, pagePath}: MetaData) {
    /**
     * Setting
     */
    const title = (pageName) ? `toimg - ${pageName}` : `toimg`;

    /**
     * Render
     */
    return (
        <>
            <Head>
                <title>{title}</title>
                <meta charSet="UTF-8" />
                <meta http-equiv="X-UA-Compatible" content="IE=edge" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="description" content="" />

                {process.env.NEXT_PUBLIC_APP_ENV !== 'production' && <meta name="robots" content="noindex,nofollow" />}

                <meta property="og:type" content="website" />
                <meta property="og:url" content={`https://toimg.kakechimaru.com${pagePath}`} />
                <meta property="og:title" content="toimg" />
                <meta property="og:image" content="https://toimg.vercel.app/ogp.jpg" />
                <meta property="og:description" content="シンプルで使いやすい画像変換ツール" />
                <meta property="og:site_name" content="toimg" />
                <meta property="og:locale" content="ja_JP" />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@kakechi_maru" />
                <meta name="twitter:creator" content="@kakechicircle" />
                <meta name="twitter:url" content={`https://toimg.kakechimaru.com${pagePath}`} />
                <meta name="twitter:title" content="toimg" />
                <meta name="twitter:description" content="" />
                <meta name="twitter:image" content="https://toimg.vercel.app/ogp.jpg" />

                <link rel="canonical" href={`https://toimg.kakechimaru.com${pagePath}`} />
                <meta name="thumbnail" content="https://toimg.vercel.app/ogp.jpg" />
                <link rel="icon" type="image/png" href="/favicon.ico" />
                <link rel="apple-touch-icon" href="/apple_touch_icon.png" />
            </Head>
        </>
    );
}