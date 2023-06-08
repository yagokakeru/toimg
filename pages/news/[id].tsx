// Next
import { useRouter } from 'next/router'

// env
export const databaseId = process.env.NEXT_PUBLIC_NOTION_DATABASE_ID!

// function
import { getDatabase, getPage, getBlocks } from '@/functions/news/notionAPI'

export default function NewsSingle({ page, blocks }: any) {
    /**
     * Setting
     */
    const router = useRouter();

    /**
     * Render
     */
    return(
        <>
            <h1>{router.query.id}の記事</h1>
        </>
    )
}

export async function getStaticPaths() {
    const database = await getDatabase(databaseId);
    return {
        paths: database.map((page) => ({ params: { id: page.id } })),
        fallback: false
    };
}

export async function getStaticProps(context: any) {
    const { id } = context.params;
    const page = await getPage(id);
    const blocks = await getBlocks(id);

    const childBlocks = await Promise.all(
        blocks.filter((block: any) => block.has_children)
        .map(async (block) => {
            return {
                id: block.id,
                children: await getBlocks(block.id)
            }
        })
    )

    const blocksWithChildren = blocks.map((block: any) => {
        if( block.has_children && !block[block.type].children ) {
            block[block.type]['children'] = childBlocks.find((x) => x.id === block.id)?.children;
        }
        return block
    })

    return {
        props: {
            page,
            blocks: blocksWithChildren
        },
        revalidate: 1,
    }
}