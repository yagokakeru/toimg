import Link from 'next/link';
import Image from 'next/image';

import Styles from './share.module.scss'

export default function Share() {

    return (
        <>
            <div className={Styles.container}>
                <p className={Styles.text}>share</p>
                <Link href="http://www.facebook.com/share.php?u=https://toimg.kakechimaru.com/to-webp/" legacyBehavior>
                    <a target="_blank" rel="noreferrer">
                        <Image className={Styles.img} src="/facebook_icon.svg" alt="Facebook" width={10} height={10} priority />
                    </a>
                </Link>
                <Link href="http://twitter.com/share?url=https://toimg.kakechimaru.com/to-webp/%0a&related=@kakechi_maru&hashtags=toimg,かけちまる" legacyBehavior>
                    <a target="_blank" rel="noreferrer">
                        <Image className={Styles.img} src="/twitter_icon.svg" alt="Twitter" width={10} height={10} priority />
                    </a>
                </Link>
            </div>
        </>
    )
}