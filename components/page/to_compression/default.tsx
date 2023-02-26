import Styles from './default.module.scss'

export default function Default() {
    return (
        <>
            <p className={Styles.drag_text}>画像をドラッグ＆ドロップ</p>
            <p className={Styles.drag_sub_text}>もしくは</p>
            <div className={Styles.btn}>画像を選択</div>
        </>
    )
}