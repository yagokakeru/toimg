import Image from 'next/image'

import Styles from './index.module.scss'

export default function Index() {
    return (
        <>
            <section className={Styles.section}>
                <div className={Styles.title_wrap}>
                    <Image className={Styles.title_img} src="/comp_logo.svg" alt="画像を圧縮" width={1} height={1} priority />
                    <h1 className={Styles.title}>画像を圧縮</h1>
                </div>
                <p className={Styles.sub_title}>JPG/PNG/GIF/SVGに対応</p>
                <p className={Styles.drag_text}>画像をドラッグ＆ドロップ</p>
                <p className={Styles.drag_sub_text}>もしくは</p>
                <div className={Styles.btn}>画像を選択</div>
                <p className={Styles.conversion_text}>これまでに<span>1234567</span>ファイル変換しました。</p>
            </section>
        </>
    )
}