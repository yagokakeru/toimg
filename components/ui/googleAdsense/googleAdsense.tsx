// Hooks
import { useEffect } from 'react'

// Type
type GoogleAdsenseProps = {
    client: string
    slot: string
    style?: React.CSSProperties
}

declare global {
    interface Window {
        adsbygoogle: { [key: string]: unknown }[]
    }
}

export default function GoogleAdsense({ client, slot, style }: GoogleAdsenseProps) {
    /**
     * UseEffect
     */
    useEffect(() => {
        const adsScript = document.createElement('script');
        adsScript.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4150493854629852';
        adsScript.async = true;
        document.body.appendChild(adsScript);

        try {
            ;(window.adsbygoogle = window.adsbygoogle || []).push({})
        } catch (err) {
            console.error(err)
        }

        return () => {
            document.body.removeChild(adsScript)
        }
    }, []);


    /**
     * Render
     */
    return (
        // <div>
            <ins
                className="adsbygoogle"
                style={style}
                data-ad-client={client}
                data-ad-slot={slot}
                // data-ad-format="auto"
                data-full-width-responsive="true"
            >
            </ins>
        // </div>
    )
}