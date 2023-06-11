/* eslint-disable @next/next/no-img-element */
// Component
import Link from 'next/link'

// env
export const databaseId = process.env.NEXT_PUBLIC_NOTION_DATABASE_ID!

// Component
import Headmeta from '@/components/base/head'
import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'
import Contents from '@/components/page/news'

// function
import { getDatabase } from '@/functions/news/notionAPI'


export default function News({ posts }: any) {
    /**
     * Render
     */
    return (
        <>
			<Headmeta pageName={'お知らせ一覧'} pagePath={'/news'} />
			<Header />
			<Contents posts={posts} />
			<Footer />
			<Product />
        </>
    )
}

export async function getStaticProps() {
	const database = await getDatabase(databaseId);
	
	return {
		props: {
			posts: database,
		},
		revalidate: 1,
	};
}