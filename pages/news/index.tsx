/* eslint-disable @next/next/no-img-element */
// Component
import Link from 'next/link'

// env
export const databaseId = process.env.NEXT_PUBLIC_NOTION_DATABASE_ID!

// function
import { getDatabase } from '@/functions/news/notionAPI'

export default function News({ posts }: any) {
    /**
     * Render
     */
    return (
        <>
            <h1>ニュース一覧</h1>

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
									{/* {post.properties.thumbnail.files.map((file: any) => {
										return (
											<img key={file.file.expiry_time} src={file.file.url} alt={post.properties.title.title[0].plain_text} />
										)
									})} */}
									<p>{post.properties.title.title[0].plain_text}</p>
									<p>{post.properties.description.rich_text[0].plain_text}</p>
								</a>
							</li>
						</>

					);
				})}
			</ol>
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