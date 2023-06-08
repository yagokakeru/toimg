// Next
import { useRouter } from 'next/router'

// env
export const databaseId = process.env.NEXT_PUBLIC_NOTION_DATABASE_ID!

// function
import { getDatabase, getPage } from '@/functions/news/notionAPI'

export default function NewsSingle({ page }: any) {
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

    return {
        props: {
            page
        },
        revalidate: 1,
    }
}