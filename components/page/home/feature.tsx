// Component
import Image from 'next/image'
import { Fragment } from 'react'

// Style
import Styles from '@/components/page/home/feature.module.scss'

const featureInfo = [
    {
        title: '無料',
        text: `無料で変換後の画像の比較や圧縮率の変更などストレスなく利用できます。`,
        img: '/feature_img01.jpg'
    },
    {
        title: 'セキュリティ',
        text: `プライバシーが心配な方へ。
        変換作業は、ローカルで完結するので、誰かにあなたの画像を見られる心配はありません。`,
        img: '/feature_img02.jpg'
    },
    {
        title: 'インストール不要',
        text: `利用するためにアプリをインストールする必要はございません。
        Web上ですぐに利用できます。`,
        img: '/feature_img03.jpg'
    }
];

export default function Feature() {
    /**
     * Render
     */
    return (
        <>
            <section className={Styles.section} id="feature">
                <div className={Styles.container}>
                    <h2 className={Styles.title}>特徴</h2>
                    <h3 className={Styles.head}>3つの強み</h3>
                    <div className={Styles.wrap}>
                        {featureInfo.map((info, index) => {
                            return (
                                <Fragment key={index}>
                                    <div className={Styles.inner} id={`inner${index}`}>
                                        <div className={Styles.info}>
                                            <h4 className={Styles.feature_title}>{info.title}</h4>
                                            <p className={Styles.feature_text}>{info.text}</p>
                                        </div>
                                        <Image className={Styles.img} src={info.img} alt={info.title} width={800} height={621} />
                                    </div>
                                </Fragment>
                            )
                        })}
                    </div>
                </div>
            </section>
        </>
    )
}