// Next
import { useRouter } from 'next/router'

export default function NewsSingle() {
    /**
     * Setting
     */
    const router = useRouter();

    /**
     * Render
     */
    return(
        <>
            <h1>{router.query.date}の記事</h1>
        </>
    )
}