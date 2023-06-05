// Component
import Link from 'next/link'

export default function News() {
    /**
     * Render
     */
    return (
        <>
            <h1>ニュース一覧</h1>

            <ul>
                <li><Link href={{pathname: '/news/230214'}}>230214に記事へ</Link></li>
                <li><Link href={{pathname: '/news/230317'}}>230317に記事へ</Link></li>
                <li><Link href={{pathname: '/news/230420'}}>230420に記事へ</Link></li>
                <li><Link href={{pathname: '/news/230501'}}>230501に記事へ</Link></li>
                <li><Link href={{pathname: '/news/231231'}}>231231に記事へ</Link></li>
            </ul>
        </>
    )
}