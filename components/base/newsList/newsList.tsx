'use client'

// Component
import Link from 'next/link'
import Image from "next/image"
import { Fragment } from 'react'
import { formatDate } from '@/libs/date'
import type { News } from '@/libs/microcms/microcms-types'

// Style
import Styles from '@/components/base/newsList/newsList.module.scss'


export default function NewsList({ posts }: { posts: News[] }) {
    /**
     * Render
     */
    return (
        <>
            {posts.map((post) => {
                const date = formatDate(post.publishedAt);
                const title = post.title ?? '';
                const desc = post.outline;

                return (
                    <Fragment key={post.id}>
                        <Link className={Styles.inner} href={`/news/${post.id}`}>
                            <div className={Styles.left}>
                                <p className={Styles.date}>{date}
                                    {post.categories.map((cate) => {
                                        return (
                                            <span key={cate.id}>{cate.name}</span>
                                        )
                                    })}
                                </p>
                                <Image
                                    className={Styles.img}
                                    src={post.thumbnail?.url || '/ogp.jpg'}
                                    width={post.thumbnail?.width || 1200}
                                    height={post.thumbnail?.height || 630}
                                    sizes="(max-width: 768px) 65vw, 16vw"
                                    alt={title}
                                />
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