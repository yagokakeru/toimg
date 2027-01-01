// Component
import Image from "next/image"
import Button from '@/components/ui/button/button'

import { formatDate } from '@/libs/date'

// Style
import Styles from '@/components/page/news/detail/index.module.scss'

import type { News } from '@/libs/microcms/microcms-types'

export default function Detail({ page }: { page: News }) {
    /**
     * Setting
     */
    const title = page.title ?? '';
    const date = formatDate(page.publishedAt);
    const thumbnail = page.thumbnail?.url || '/ogp.jpg';

    /**
     * Render
     */
    return (
        <>
            <section className={Styles.section}>
                <div className={Styles.container}>
                    <p className={Styles.date}>{date}
                        {page.categories.map((cate) => {
                            return (
                                <span className={Styles.cate} key={cate.id}>{cate.name}</span>
                            )
                        })}
                    </p>
                    <h1 className={Styles.title}>{title}</h1>
                    <Image
                        className={Styles.thumbnail}
                        src={thumbnail}
                        width={page.thumbnail?.width || 1200}
                        height={page.thumbnail?.height || 630}
                        sizes="(max-width: 940px) 92vw, 940px"
                        alt={title}
                    />

                    <div className={Styles.content} dangerouslySetInnerHTML={{ __html: page.content?.body ?? '' }} />

                    <div className={Styles.btn}>
                        <Button text='Back Page' back={true} />
                    </div>
                </div>
            </section>
        </>
    );
}