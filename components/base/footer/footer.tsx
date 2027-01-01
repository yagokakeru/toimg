'use client'

// Hooks
import { useRouter, usePathname } from 'next/navigation'

// Component
import Link from 'next/link'
import Image from "next/image"
import { Link as Scroll } from 'react-scroll'

// Style
import Styles from './footer.module.scss'

export default function Footer() {
    /**
     * Setting
     */
    const router = useRouter();
    const pathname = usePathname();

    /**
     * Render
     */
    return (
        <>
            <footer className={Styles.container}>
                <div className={Styles.wrap}>
                    <div className={Styles.bottom_inner}>
                        <Link href={{ pathname: '/' }}>
                            <Image
                                className={Styles.logo}
                                src="/footer_logo.svg"
                                alt="toimg"
                                width={18}
                                height={5}
                                style={{
                                    maxWidth: "100%",
                                    height: "auto"
                                }} />
                        </Link>
                        <div className={Styles.menu_list}>
                            <Link className={Styles.menu} href={{ pathname: '/news' }}>お知らせ</Link>
                            {
                                    (pathname == '/') ? 
                                    <>
                                        <Scroll className={Styles.menu} to='feature' spy={ true } smooth={ true } duration={ 600 } offset={ 0 }>特徴</Scroll>
                                        <Scroll className={Styles.menu} to='contact' spy={ true } smooth={ true } duration={ 600 } offset={ 0 }>お問い合わせ</Scroll>
                                    </>
                                    :
                                    <>
                                        <Link href={`/#feature`} className={Styles.menu}>
                                            特徴
                                        </Link>
                                        <Link href={`/#contact`} className={Styles.menu}>
                                            お問い合わせ
                                        </Link>
                                    </>
                                }
                        </div>
                        <p className={Styles.copyright}>© 2023 toimg. All rights reserved</p>
                    </div>
                </div>
            </footer>
        </>
    );
}