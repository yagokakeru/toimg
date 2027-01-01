// Component
import Image from "next/image"
import Button from '@/components/ui/button/button'

import dayjs from 'dayjs';

// Style
import Styles from '@/components/page/news/detail/index.module.scss'

export default function Detail({ page }: any) {
    /**
     * Setting
     */
    const title = page.title;
    const date = dayjs(page.publishedAt).format('YY.MM.DD');
    const thumbnail = page.thumbnail?.url || '/ogp.jpg';

    /**
     * Render
     */
    return (
        <>
            <section className={Styles.section}>
                <div className={Styles.container}>
                    <p className={Styles.date}>{date}
                        {page.categories.map((cate: any) => {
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
                        alt={title}
                    />

                    <div className={Styles.content} dangerouslySetInnerHTML={{ __html: page.content.body }} />

                    <div className={Styles.btn}>
                        <Button text='Back Page' back={true} />
                    </div>
                </div>
            </section>
        </>
    );
}