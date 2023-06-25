// Next
import { NextApiRequest, NextApiResponse } from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse) {  
    if(req.method === 'POST') {
        const sgMail = require('@sendgrid/mail');
        sgMail.setApiKey(process.env.NEXT_PUBLIC_SendGrid_API_KEY); //SendGridのAPIキー

        const msg = {
            to: req.body.email,
            from: 'info@kakechimaru.com',
            subject: 'お問合せありがとうございました。',
            text: 'お問合せを受け付けました。回答をお待ちください。' + req.body.message,
            html: 'お問合せを受け付けました。回答をお待ちください。' + req.body.message,
        };

        (async () => {
            try {
                await sgMail.send(msg);
            } catch (error) {
                console.error(error);
                if (error.response) {
                    console.error(error.response.body)
                }
            }
        })();
    }
    
        res.status(200)
}