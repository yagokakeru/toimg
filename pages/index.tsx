// Component
import Headmeta from '@/components/base/head'
import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'
import MainvVisual from '@/components/page/home/index'
import News from '@/components/page/home/news'
import Feature from '@/components/page/home/feature'
import Contact from '@/components/page/home/contact'

// env
export const databaseId = process.env.NEXT_PUBLIC_NOTION_DATABASE_ID!

// function
import { getDatabase } from '@/functions/news/notionAPI'

export default function Home({ posts }: any) {

	/**
     * Render
     */
	return (
		<>
			<Headmeta pageName={undefined} pagePath={'/'} />
			<Header />
			<MainvVisual posts={posts} />
			<News posts={posts} />
			<Feature />
			<Contact />
			<Footer />
			<Product />
		</>
	)
}


export async function getStaticProps() {
	const database = await getDatabase(databaseId);
	const limitDatabase = database.slice(0, 3);
	
	return {
		props: {
			posts: limitDatabase,
		},
		revalidate: 1,
	};
}