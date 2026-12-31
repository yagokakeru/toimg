// Component
import Link from 'next/link'
import Image from "next/image"
import { Fragment } from 'react'

// Style
import Styles from '@/components/base/newsList/newsList.module.scss'


export default function NewsList({ posts }: any) {
    /**
     * Render
     */
    return (
        <>
            {posts.map((post: any) => {
                const date = new Date(post.created_time).toISOString().split('T')[0].replace(/-/g, '.');
                const title = post.properties.title.title[0].plain_text;
                const desc = post.properties.description.rich_text[0].plain_text;

                return (
                    <Fragment key={post.id}>
                        <Link className={Styles.inner} href={`/news/${post.id}`}>
                            <div className={Styles.left}>
                                <p className={Styles.date}>{date}
                                    {post.properties.category.multi_select.map((cate: any) => {
                                        return (
                                            <span key={cate.id}>{cate.name}</span>
                                        )
                                    })}
                                </p>
                                {post.properties.thumbnail.files.map((file: any) => {
                                    const src = (file.type === 'file') ? file.file.url : file.external.url;
                                    return (
                                        <Image
                                            key={file.name}
                                            className={Styles.img}
                                            src={src}
                                            width={1200}
                                            height={630}
                                            alt={title}
                                            style={{
                                                maxWidth: "100%",
                                                height: "auto"
                                            }} />
                                    );
                                })}
                            </div>
                            <h4 className={Styles.title}>{title}</h4>
                            <p className={Styles.desc}>{desc}</p>
                        </Link>
                    </Fragment>
                );
            })}
        </>
    );
}