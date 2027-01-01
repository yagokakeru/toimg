'use client'

// Dependencies
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

// Style
import Styles from '@/components/page/home/contact.module.scss'
import { useRouter } from 'next/navigation';

export default function Contact() {
    /**
     * Setting
     */
    const schema = yup.object({
        type: yup.string().required('選択必須です。'),
        name: yup.string().required('入力必須の項目です。').max(100, '100文字以内で入力してください。'),
        email: yup.string().email('メールアドレスの形式ではありません。').required('入力必須の項目です。'),
        message: yup.string().required('入力必須の項目です。'),
    });
    
    const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema)});
    const router = useRouter();


    /**
     * Function
     */
    const registerUser = async (data: any) => {
        const res = await fetch('/api/sendMail', {
            method: 'POST',
            headers: {
                Accept: 'application/json, text/plain, */*',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data),
        });
        router.push('/thanks');
    }


    /**
     * Render
     */
    return(
        <>
            <section className={Styles.section} id="contact">
                <div className={Styles.container}>
                    <h2 className={Styles.title}>お問い合わせ</h2>
                    <h3 className={Styles.head}>お気軽に</h3>
                    <form className={Styles.form} onSubmit={handleSubmit(registerUser)}>
                        <div className={Styles.form_inner}>
                            <div className={Styles.form_box}>
                                <div className={Styles.form_line}>
                                    <label className={Styles.form_head} htmlFor="type">お問い合わせ種別</label>
                                    <select className={Styles.form_select} id="type" {...register('type')}>
                                        <option value="サービスについて">サービスについて</option>
                                        <option value="サイトコンテンツについて">サイトコンテンツについて</option>
                                        <option value="その他">その他</option>
                                    </select>
                                    <div className={Styles.form_error}>{errors.type?.message}</div>
                                </div>
                                <div className={Styles.form_line}>
                                    <label className={Styles.form_head} htmlFor="name">名前</label>
                                    <input className={Styles.form_input} type="text" id="name" placeholder='山田　太郎' {...register('name')} />
                                    <div className={Styles.form_error}>{errors.name?.message}</div>
                                </div>
                                <div className={Styles.form_line}>
                                    <label className={Styles.form_head} htmlFor="email">メールアドレス</label>
                                    <input className={Styles.form_input} id="email" placeholder='info@example.com' {...register('email')} />
                                    <div className={Styles.form_error}>{errors.email?.message}</div>
                                </div>
                            </div>
                        </div>
                        <div className={Styles.form_inner}>
                            <div className={Styles.form_box}>
                                <div className={Styles.form_line}>
                                    <label className={Styles.form_head} htmlFor="message">お問い合わせ内容</label>
                                    <textarea className={Styles.form_textarea} id="message" placeholder='できるだけ具体的にご記入ください。' {...register('message')}></textarea>
                                    <div className={Styles.form_error}>{errors.message?.message}</div>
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