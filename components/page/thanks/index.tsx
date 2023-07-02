// Component
import Button from '@/components/ui/button/button'

//Style
import Styles from '@/components/page/thanks/index.module.scss'

export default function Main() {
    /**
     * Render
     */
    return (
        <>
            <section className={Styles.section}>
                <div className={Styles.container}>
                    <h2 className={Styles.title}>お問い合わせ完了</h2>
                    <h3 className={Styles.head}>メッセージは<br />送信されました👍</h3>
                    <p className={Styles.text}>お問い合わせいただきありがとうございました。<br />なお、受付完了メールが届いていない場合は、お手数ですが迷惑メールフォルダをご確認いただくか、<br className='pc' />info@kakechimaru.comからの受信ができるように、メールアドレス・ドメインの登録をして再度ご入力をお願いいたします。</p>
                    <Button text={'Back Page'} back={true} />
                </div>
            </section>
        </>
    );
}