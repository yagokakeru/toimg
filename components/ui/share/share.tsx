/* eslint-disable @next/next/no-img-element */

// Component
import Link from 'next/link';

// Style
import Styles from './share.module.scss'

// Type
type Props = {
    path: string
}

export default function Share({ path }: Props) {

    return (
        <>
            <div className={Styles.container}>
                <p className={Styles.text}>share</p>
                <Link href={`http://www.facebook.com/share.php?u=https://toimg.kakechimaru.com/${path}/`} legacyBehavior>
                    <a target="_blank" rel="noreferrer">
                        <img className={Styles.img} src="/facebook_icon.svg" alt="Facebook" width={10} height={10} />
                    </a>
                </Link>
                <Link href={`http://twitter.com/share?url=https://toimg.kakechimaru.com/${path}/%0a&related=@kakechi_maru&hashtags=toimg,かけちまる`} legacyBehavior>
                    <a target="_blank" rel="noreferrer">
                        <img className={Styles.img} src="/twitter_icon.svg" alt="Twitter" width={10} height={10} />
                    </a>
                </Link>
            </div>
        </>
    )
}