// Dependencies
import { Client } from '@notionhq/client'

const notion = new Client({
    auth: process.env.NEXT_PUBLIC_NOTION_API_KEY
});

export async function getDatabase(databaseId: string) {
    const response = await notion.databases.query({
        database_id: databaseId,
    });
    return response.results;
}

export async function getPage(pageId: string) {
    const response = await notion.pages.retrieve({
        page_id: pageId
    });
    return response;
}

export async function getBlocks(blockId: string) {
    const response = await notion.blocks.children.list({
        block_id: blockId,
        page_size: 50,
    });

    return response.results;
    // const blocks = [];
    // let cursor;

    // while( true ) {
    //     const { results, next_cursor } = await notion.blocks.children.list({
    //         start_cursor: cursor,
    //         block_id: blockId
    //     });

    //     blocks.push(...results);

    //     if( !next_cursor ) {
    //         break;
    //     }

    //     cursor = next_cursor;
    // }
    // return blocks;
}