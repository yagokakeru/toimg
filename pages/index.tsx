/* eslint-disable @next/next/no-img-element */
// Component
import Headmeta from '@/components/base/head'
import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'
import Contents from '@/components/page/home/index'
import News from '@/components/page/home/news'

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
			<Contents />
			<News />

			<ol>
				{posts.map((post: any) => {
					const date = new Date(post.created_time).toISOString().split('T')[0].replace(/-/g, '.');

					return (
						<>
							<li key={post.id} style={{marginBottom: '30px'}}>
								<a href={`/news/${post.id}`}>
									<p>{date}</p>
									{post.properties.category.multi_select.map((cate: any) => {
										return (
											<p key={cate.id}>{cate.name}</p>
										)
									})}
									{post.properties.thumbnail.files.map((file: any) => {
										const src = (file.type === 'file') ? file.file.url : file.external.url;
										console.log(file);
										return (
											<img key={file.name} src={src} alt={post.properties.title.title[0].plain_text} />
										)
									})}
									<p>{post.properties.title.title[0].plain_text}</p>
									<p>{post.properties.description.rich_text[0].plain_text}</p>
								</a>
							</li>
						</>

					);
				})}
			</ol>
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
		// revalidate: 1,
	};
}