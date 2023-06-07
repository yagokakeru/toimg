// notion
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