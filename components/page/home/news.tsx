'use client'

// Component
import Button from '@/components/ui/button/button'
import NewsList from '@/components/base/newsList/newsList'

// Style
import Styles from '@/components/page/home/news.module.scss'

import type { News } from '@/libs/microcms/microcms-types'

export default function News({ posts }: { posts: News[] }) {
    /**
     * Render
     */
    return(
        <>
            <section className={Styles.section}>
                <div className={Styles.container}>
                    <div className={Styles.title_wrap}>
                        <div className={Styles.title_inner}>
                            <h2 className={Styles.title}>お知らせ</h2>
                            <h3 className={Styles.head}>機能追加や<br />画像に関するブログ</h3>
                        </div>
                        <Button text='Learn More' href='/news' />
                    </div>
                    <div className={Styles.news_wrap}>
                        <NewsList posts={posts} />
                    </div>
                </div>
            </section>
        </>
    )
}
