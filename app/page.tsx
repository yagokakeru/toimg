import Product from '@/components/base/product/product'
import MainvVisual from '@/components/page/home/index'
import News from '@/components/page/home/news'
import Feature from '@/components/page/home/feature'
import Contact from '@/components/page/home/contact'
import { getBlogPosts } from '@/libs/microcms/getNews'
import { pageOpenGraph } from '@/libs/metadata'

import type { Metadata } from 'next'

export const metadata: Metadata = {
    alternates: {
        canonical: '/',
    },
    openGraph: pageOpenGraph('/'),
}

// 記事の公開時はDeploy Hookで再ビルドされる。失敗した場合に備え、1時間ごとにも更新する
export const revalidate = 3600

export default async function Home() {
    const posts = await getBlogPosts(5);

    /**
     * Render
     */
    return (
        <>
            <MainvVisual posts={posts} />
            <News posts={posts} />
            <Feature />
            <Contact />
            <Product />
        </>
    )
}