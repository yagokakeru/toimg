/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
// import Image from 'next/image'

import topStyles from '@/components/page/home/index.module.scss'

export default function Contents() {
    return (
        <>
            <section className={topStyles.section_mv}>
                <div className={topStyles.mv_container}>
                    <div className={topStyles.mv_info_wrap}>
                        <div className={topStyles.mv_info_news_inner}>
                            {/* <Image className={topStyles.mv_info_news_icon} src="/news_icon.svg" alt="ニュース" width={29} height={26} priority /> */}
                            <img className={topStyles.mv_info_news_icon} src="/news_icon.svg" alt="ニュース" width={29} height={26} />
                            <div className={topStyles.mv_info_news_box}>
                                <div className={topStyles.mv_info_news_list}>
                                    <Link className={topStyles.mv_info_news_line} href={{ pathname: "/news/230314" }}>
                                        {/* <Image className={topStyles.mv_info_news_img} src="/news_thum01.jpg" alt="圧縮クオリティを選択できるようになりました。" width={32} height={17} priority /> */}
                                        <img className={topStyles.mv_info_news_img} src="/news_thum01.jpg" alt="圧縮クオリティを選択できるようになりました。" width={32} height={17} />
                                        <p className={topStyles.mv_info_news_title}>圧縮クオリティを選択できるようになりました。</p>
                                    </Link>
                                    <Link className={topStyles.mv_info_news_line} href={{ pathname: "/news/230430" }}>
                                        {/* <Image className={topStyles.mv_info_news_img} src="/news_thum01.jpg" alt="pictureタグで画像を出し分けてWebP非対応ブラウザ対策をする方法" width={32} height={17} priority /> */}
                                        <img className={topStyles.mv_info_news_img} src="/news_thum01.jpg" alt="pictureタグで画像を出し分けてWebP非対応ブラウザ対策をする方法" width={32} height={17} />
                                        <p className={topStyles.mv_info_news_title}>pictureタグで画像を出し分けてWebP非対応ブラウザ対策をする方法</p>
                                    </Link>
                                    <Link className={topStyles.mv_info_news_line} href={{ pathname: "/news/230524" }}>
                                        {/* <Image className={topStyles.mv_info_news_img} src="/news_thum01.jpg" alt="背景を切り替える機能を追加しました。" width={32} height={17} priority /> */}
                                        <img className={topStyles.mv_info_news_img} src="/news_thum01.jpg" alt="背景を切り替える機能を追加しました。" width={32} height={17} />
                                        <p className={topStyles.mv_info_news_title}>背景を切り替える機能を追加しました。</p>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <h2 className={topStyles.mv_info_title}>シンプルで使いやすい<br />画像変換ツール</h2>
                        <p className={topStyles.mv_info_text}>無料かつWeb上で完結する<br className="sp" />画像変換ツールです。<br />変換機能だけでなく画像に関する情報も<br className="sp" />合わせて提供しています。</p>
                        {/* <div className={topStyles.mv_info_btn_inner}>
                            <Link className={topStyles.mv_info_btn} href={{ pathname: "/" }}>Premiumプラン</Link>
                            <Link className={topStyles.mv_info_btn} href={{ pathname: "/" }}>ログイン</Link>
                        </div> */}
                    </div>
                    {/* <Image className={topStyles.mv_img} src="/mv_main.svg" alt="メイン画像" width={727} height={615} priority /> */}
                    <img className={topStyles.mv_img} src="/mv_main.svg" alt="メイン画像" width={727} height={615} />
                </div>
            </section>
        </>
    )
}

