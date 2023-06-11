// React
import { Fragment } from 'react'

// Next
// import { useRouter } from 'next/router'

// Component
import Image from 'next/image'
import Headmeta from '@/components/base/head'
import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'

// env
export const databaseId = process.env.NEXT_PUBLIC_NOTION_DATABASE_ID!

// function
import { getDatabase, getPage, getBlocks } from '@/functions/news/notionAPI'
// import { renderBlock } from '@/functions/news/renderBlock'

export function Text({ text }: any) {
    if(!text) {
        return null;
    }

    return text.map((value: any) => {
        const { text } = value;
        return (
            <span key={text.content}>{text.content}</span>
        )
    })
}

function renderBlock(block: any) {
    const { type, id } = block;
    const value = block[type];

    console.log(value);
    console.log(type);

    switch( type ) {
        case 'paragraph':
            return (
                <p>
                    <Text text={value.rich_text} />
                </p>
            );
        case 'heading_1':
            return (
                <h1>
                    <Text text={value.rich_text} />
                </h1>
            );
        case 'heading_2':
            return (
                <h2>
                    <Text text={value.rich_text} />
                </h2>
            );
        case 'image':
            const caption = value.caption ? value.caption[0]?.plain_text : '';
            return (
                <Image src={value.external.url} width={120} height={63} alt={caption} />
            );
        case 'video':
            return (
                <video src={value.file.url}></video>
            );
        default:
            return 'サポートしていない形式';
    }
}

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
    // console.log(blocks);
    // console.log(page);

    // renderBlock(blocks[0]);



    /**
     * Render
     */
    return(
        <>
            <Headmeta pageName={'お知らせ一覧'} pagePath={'/news'} />
			<Header />







            <h1>{title}</h1>
            <p>{date}</p>
            <ul>
                {page.properties.category.multi_select.map((cate: any) => {
                return (
                    <li key={cate.id}>{cate.name}</li>
                )})}
            </ul>
            <Image src={thumbnail} width={120} height={63} alt={title} />
            {blocks.map((block: any) => {
                return (
                    <Fragment key={block.id}>
                        {renderBlock(block)}
                    </Fragment>
                );
            })}







            <Footer />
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