// Dependencies
import sgMail from '@sendgrid/mail'
import { EmailData } from '@sendgrid/helpers/classes/email-address'

// Next
import { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {  
    if(req.method === 'POST') {
        sgMail.setApiKey(process.env.NEXT_PUBLIC_SendGrid_API_KEY!); //SendGridのAPIキー

        const message = req.body.message.replace(/\n/g, '<br />');

        // ユーザーへの返信
        const msgToUser = {
            to: req.body.email,
            from: {
                email: 'info@kakechimaru.com',
                name: 'toimg'
            },
            subject: 'toimgお問い合せ',
            text: 'お問い合せを受け付けました。回答をお待ちください。' + req.body.message,
            html: `
                <p>${req.body.name} 様<br/>お問い合せありがとうございました。<br/>以下の内容でお問い合せを受け付けました。</p>
                <br/>
                <p>──────────────</p>
                <p>お問い合わせ種別：${req.body.type}</p>
                <p>名前：${req.body.name}</p>
                <p>メールアドレス：${req.body.email}</p>
                <p>お問い合わせ内容：<br/>${message}</p>
                <p>──────────────</p>
                <br/>
                <p>このメールは、toimg（https://toimg.kakechimaru.com/）のお問い合せフォームから送信されました。</p>
            `,
        };

        // 管理者への返信
        const msgToManager = {
            to: 'info@kakechimaru.com',
            from: {
                email: 'info@kakechimaru.com',
                name: 'toimg'
            },
            subject: 'toimgお問い合せ',
            text: 'お問い合せを受け付けました。回答をお待ちください。' + req.body.message,
            html: `
                <p>${req.body.name} 様から以下の内容でお問い合せを受け付けました。</p>
                <br/>
                <p>──────────────</p>
                <p>お問い合わせ種別：${req.body.type}</p>
                <p>名前：${req.body.name}</p>
                <p>メールアドレス：${req.body.email}</p>
                <p>お問い合わせ内容：<br/>${message}</p>
                <p>──────────────</p>
                <br/>
                <p>このメールは、toimg（https://toimg.kakechimaru.com/）のお問い合せフォームから送信されました。</p>
            `,
        };

        (async () => {
            try {
                await sgMail.send(msgToUser);
                await sgMail.send(msgToManager);
                res.status(200).json(msgToManager);
            } catch (error) {
                console.error(error);
                res.status(500).json(error);
            }
        })();
    }
    

}