/* eslint-disable @next/next/no-img-element */
// Next
// import { useRouter } from 'next/router'

// env
export const databaseId = process.env.NEXT_PUBLIC_NOTION_DATABASE_ID!

// function
import { getDatabase, getPage, getBlocks } from '@/functions/news/notionAPI'
import { renderBlock } from '@/functions/news/renderBlock'

export default function NewsSingle({ page, blocks }: any) {
    /**
     * Setting
     */
    // const router = useRouter();

    const title = page.properties.title.title[0].plain_text;
    const date = new Date(page.created_time).toISOString().split('T')[0].replace(/-/g, '.');
    const thumbnail = page.properties.thumbnail.files[0].file.url

    // console.log(blocks[0]["paragraph"]);
    // console.log(blocks[0]["paragraph"].rich_text);
    // console.log(blocks[0]);
    console.log(blocks);
    console.log(page);

    // renderBlock(blocks[0]);

    /**
     * Render
     */
    return(
        <>
            <h1>{title}</h1>
            <p>{date}</p>
            <ul>
                {page.properties.category.multi_select.map((cate: any) => {
                return (
                    <li key={cate.id}>{cate.name}</li>
                )})}
            </ul>
            <img src={thumbnail} alt={title} />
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