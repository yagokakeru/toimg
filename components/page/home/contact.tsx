// Style
import Styles from '@/components/page/home/contact.module.scss'

export default function Contact() {
    /**
     * Render
     */
    return(
        <>
            <section className={Styles.section}>
                <div className={Styles.container}>
                    <h2 className={Styles.title}>お問い合わせ</h2>
                    <h3 className={Styles.head}>お気軽に</h3>
                    <form className={Styles.form}>
                        <div className={Styles.form_inner}>
                            <div className={Styles.form_box}>
                                <div className={Styles.form_line}>
                                    <label className={Styles.form_head} htmlFor="type">お問い合わせ種別</label>
                                    <select className={Styles.form_select} name="type" id="type" required>
                                        <option value="サービスについて">サービスについて</option>
                                        <option value="サイトコンテンツについて">サイトコンテンツについて</option>
                                        <option value="その他">その他</option>
                                    </select>
                                </div>
                                <div className={Styles.form_line}>
                                    <label className={Styles.form_head} htmlFor="name">名前</label>
                                    <input className={Styles.form_input} type="text" name="name" id="name" required />
                                </div>
                                <div className={Styles.form_line}>
                                    <label className={Styles.form_head} htmlFor="email">メールアドレス</label>
                                    <input className={Styles.form_input} type="email" name="email" id="email" required />
                                </div>
                            </div>
                        </div>
                        <div className={Styles.form_inner}>
                            <div className={Styles.form_box}>
                                <div className={Styles.form_line}>
                                    <label className={Styles.form_head} htmlFor="content">お問い合わせ内容</label>
                                    <textarea className={Styles.form_textarea} name="content" id="content"></textarea>
                                </div>
                                {/* <label className={Styles.checkbox_line}>
                                    <input className={Styles.form_checkbox} type="checkbox" name="privacy" />
                                    <p className={Styles.form_privacy}>プライバシーポリシーに同意</p>
                                </label> */}
                                <button className={Styles.form_submit} type="submit">送信</button>
                            </div>
                        </div>
                    </form>
                </div>
            </section>
        </>
    )
}