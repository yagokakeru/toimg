// Component
import NewsList from '@/components/base/newsList/newsList'

// Style
import Styles from '@/components/page/news/index.module.scss'

import type { News } from '@/libs/microcms/microcms-types'

export default function Contents({ posts }: { posts: News[] }) {
    /**
     * Render
     */
    return (
        <>
            <section className={Styles.section}>
                <div className={Styles.container}>
                    <h2 className={Styles.title}>お知らせ</h2>
                    <h3 className={Styles.head}>機能追加や<br />画像に関するブログ</h3>
                    <div className={Styles.news_wrap}>
                        <NewsList posts={posts} />
                    </div>
                </div>
            </section>
        </>
    )
}