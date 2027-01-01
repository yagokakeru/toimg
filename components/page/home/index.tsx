'use client'

// Dependencies
import { Splide, SplideSlide } from '@splidejs/react-splide'
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll'

// Component
import Link from 'next/link'
import Image from "next/image"

// Style
import topStyles from '@/components/page/home/index.module.scss'
import '@splidejs/react-splide/css'

import type { News } from '@/libs/microcms/microcms-types'

export default function MainvVisual({ posts }: { posts: News[] }) {

    /**
     * Render
     */
    return (
        <>
            <section className={topStyles.section_mv}>
                <div className={topStyles.mv_container}>
                    <div className={topStyles.mv_info_wrap}>
                        <div className={topStyles.mv_info_news_inner}>
                            <Image
                                className={topStyles.mv_info_news_icon}
                                src="/news_icon.svg"
                                alt="ニュース"
                                width={29}
                                height={26}
                                style={{
                                    maxWidth: "100%",
                                    height: "auto"
                                }} />
                            <div className={topStyles.mv_info_news_box}>
                                <Splide className={topStyles.mv_info_news_list}
                                    options = {
                                        {
                                            fixedWidth: 'auto',
                                            gap: 24,
                                            type: 'loop',
                                            arrows: false,
                                            drag: 'free',
                                            flickPower: 300,
                                            pagination: false,
                                        
                                            autoScroll: {
                                                autoStart: true,
                                                speed: 1,
                                                pauseOnHover: false,
                                                pauseOnFocus: false,
                                            }
                                        }
                                    }
                                    extensions={{ AutoScroll }}
                                >
                                    {posts.map((post) => {
                                        return (
                                            <SplideSlide key={post.id} >
                                                <Link className={topStyles.mv_info_news_line} href={`/news/${post.id}`}>
                                                    <Image
                                                        className={topStyles.mv_info_news_img}
                                                        src={post.thumbnail?.url || '/ogp.jpg'}
                                                        width={120}
                                                        height={63}
                                                        alt={post.title ?? ''}
                                                    />
                                                    <p className={topStyles.mv_info_news_title}>{post.title}</p>
                                                </Link>
                                            </SplideSlide>
                                        );
                                    })}
                                </Splide>
                            </div>
                        </div>
                        <h2 className={topStyles.mv_info_title}>シンプルで使いやすい<br />画像変換ツール</h2>
                        <p className={topStyles.mv_info_text}>無料かつWeb上で完結する<br className="sp" />画像変換ツールです。<br />変換機能だけでなく画像に関する情報も<br className="sp" />合わせて提供しています。</p>
                    </div>
                    <Image
                        className={topStyles.mv_img}
                        src="/mv_main.svg"
                        alt="メイン画像"
                        width={727}
                        height={615}
                        priority
                        style={{
                            maxWidth: "100%",
                            height: "auto"
                        }} />
                </div>
            </section>
        </>
    );
}

