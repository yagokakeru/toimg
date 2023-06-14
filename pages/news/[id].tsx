// Component
import Headmeta from '@/components/base/head'
import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'
import Detail from '@/components/page/news/detail'
import Share from '@/components/ui/share/share'

// env
export const databaseId = process.env.NEXT_PUBLIC_NOTION_DATABASE_ID!

// function
import { getDatabase, getPage, getBlocks } from '@/functions/news/notionAPI'


export default function NewsSingle({ page, blocks }: any) {
    /**
     * Setting
     */
    const title = page.properties.title.title[0].plain_text;

    /**
     * Render
     */
    return(
        <>
            <Headmeta pageName={title} pagePath={`/news/${page.id}`} />
			<Header />
            <Detail page={page} blocks={blocks} />
            <Footer />
            <Share path={`/news/${page.id}`} />
			<Product />
        </>
    )
}

export async function getStaticPaths() {
    const database = await getDatabase(databaseId);
    return {
        paths: database.map((page: any) => ({ params: { id: page.id } })),
        fallback: false
    };
}

export async function getStaticProps(context: any) {
    const { id } = context.params;
    const page = await getPage(id);
    const blocks = await getBlocks(id);

    // const childBlocks = await Promise.all(
    //     blocks.filter((block: any) => block.has_children)
    //     .map(async (block) => {
    //         return {
    //             id: block.id,
    //             children: await getBlocks(block.id)
    //         }
    //     })
    // )

    // const blocksWithChildren = blocks.map((block: any) => {
    //     if( block.has_children && !block[block.type].children ) {
    //         block[block.type]['children'] = childBlocks.find((x) => x.id === block.id)?.children;
    //     }
    //     return block
    // })

    return {
        props: {
            page,
            // blocks: blocksWithChildren
            blocks
        },
        revalidate: 1,
    }
}