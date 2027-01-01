import Product from '@/components/base/product/product'
import Contents from '@/components/page/news'
import { getAllBlogPosts } from '@/libs/microcms/getNews'
import { pageOpenGraph } from '@/libs/metadata'

import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'お知らせ一覧',
    alternates: {
        canonical: '/news',
    },
    openGraph: pageOpenGraph('/news'),
}

// 記事の公開時はDeploy Hookで再ビルドされる。失敗した場合に備え、1時間ごとにも更新する
export const revalidate = 3600

export default async function News() {
    const posts = await getAllBlogPosts();

    return (
        <>
            <Contents posts={posts} />
            <Product />
        </>
    )
}
