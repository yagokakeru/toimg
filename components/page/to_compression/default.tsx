import Styles from './default.module.scss'

export default function Default() {
    function aaa(event: any) {
        console.log(event.target.files);
    }

    return (
        <>
            <p className={Styles.drag_text}>画像をドラッグ＆ドロップ</p>
            <p className={Styles.drag_sub_text}>もしくは</p>
            <label className={Styles.btn}>
                画像を選択
                <input className={Styles.input} name="myFile[]" type="file" accept=".png, .jpg, .jpeg, .gif, .svg" multiple onChange={aaa}></input>
            </label>
        </>
    )
}