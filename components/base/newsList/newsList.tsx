'use client'

// Component
import Link from 'next/link'
import Image from "next/image"
import { Fragment } from 'react'
import dayjs from 'dayjs';

// Style
import Styles from '@/components/base/newsList/newsList.module.scss'


export default function NewsList({ posts }: any) {
    /**
     * Render
     */
    return (
        <>
            {posts.map((post: any) => {
                const date = dayjs(post.publishedAt).format('YY.MM.DD');
                const title = post.title;
                const desc = post.outline;

                return (
                    <Fragment key={post.id}>
                        <Link className={Styles.inner} href={`/news/${post.id}`}>
                            <div className={Styles.left}>
                                <p className={Styles.date}>{date}
                                    {post.categories.map((cate: any) => {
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