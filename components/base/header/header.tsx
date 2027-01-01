'use client'

// React
import { useLayoutEffect, useRef, useState } from 'react'

// Hooks
import useWindowSize from '@/hooks/useWindowSize'
import { useRouter, usePathname } from 'next/navigation'

// Component
import Link from 'next/link'
import Image from "next/image"
import { Link as Scroll } from 'react-scroll'

// Dependencies
import { gsap } from 'gsap'

// Style
import header from './header.module.scss'


export default function Header() {
    /**
     * Setting
     */
    const [ menuActive, setMenuActive ] = useState(true);
    const refMenuInner = useRef<HTMLDivElement>(null);
    const refNavBox = useRef<HTMLDivElement>(null);
    const [ WinWidth ] = useWindowSize();

    const router = useRouter();
    const pathname = usePathname();

    /**
     * Function
     */
    function menuClick() {
        if (WinWidth <= 768) {
            setMenuActive(!menuActive);
        }
    }

    /**
     * Animation
     * menuActiveがtrueのときメニューは閉じている
     */
    useLayoutEffect(() => {
        // 画面幅の取得前は何もしない
        if (WinWidth === 0) return;

        if (WinWidth > 768) {
            gsap.set(refMenuInner.current, { width: 'auto' });
            gsap.set(refNavBox.current, { clearProps: 'maxHeight' });
        } else if (menuActive) {
            gsap.to(refMenuInner.current, { duration: .3, width: '56px' });
            gsap.to(refNavBox.current, { duration: .3, maxHeight: '0px' });
        } else {
            gsap.to(refMenuInner.current, { duration: .3, width: '120px' });
            gsap.to(refNavBox.current, { duration: .3, maxHeight: '122px' });
        }
    }, [WinWidth, menuActive]);

    /**
     * Render
     */
    return (
        <>
            <header className={header.container}>
                <div className={header.wrap}>
                    <h1>
                        <Link className={header.logo_inner} href={{ pathname: '/' }}>
                            <Image
                                className={header.logo}
                                src="/header_logo.svg"
                                alt="toimg"
                                width={1}
                                height={1}
                                style={{
                                    maxWidth: "100%",
                                    height: "auto"
                                }} />
                        </Link>
                    </h1>

                    <div
                        className={header.menu_inner}
                        ref={refMenuInner}
                        onClick={() => menuClick()}
                    >
                        <div className={header.menu_btn}>Menu</div>
                        <div className={header.nav_box} ref={refNavBox}>
                            <div className={header.nav_content_box}>
                                <Link className={header.nav} href={{ pathname: '/news' }}>お知らせ</Link>
                                {
                                    (pathname == '/') ?
                                    <>
                                        <Scroll className={header.nav} to='feature' smooth={ true } duration={ 600 }>特徴</Scroll>
                                        <Scroll className={header.nav} to='contact' smooth={ true } duration={ 600 }>お問い合わせ</Scroll>
                                    </>
                                    :
                                    <>
                                        <Link href={`/#feature`} className={header.nav}>
                                            特徴
                                        </Link>
                                        <Link href={`/#contact`} className={header.nav}>
                                            お問い合わせ
                                        </Link>
                                    </>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}