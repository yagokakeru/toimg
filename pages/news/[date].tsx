import { useRouter } from 'next/router';

export default function NewsSingle() {
    const router = useRouter();
    return(
        <>
            <h1>{router.query.date}の記事</h1>
        </>
    )
}

// export async function getServerSideProps(context: any) {
//     const { query } = context;
//     return {
//         props: { query }
//     }
// }