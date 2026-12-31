// React
import { useRef, useState } from 'react'

// Hooks
import useWindowSize from '@/hooks/useWindowSize'
import { useRouter } from 'next/router'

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


    /**
     * Function
     */
    function menuOpen() {
        gsap.to(refMenuInner.current, .3, { width: '120px' });
        gsap.to(refNavBox.current, .3, { maxHeight: '122px' });
    }

    function menuClose() {
        gsap.to(refMenuInner.current, .3, { width: '56px' });
        gsap.to(refNavBox.current, .3, { maxHeight: '0px' });
    }

    function menuClick() {
        if (WinWidth > 768) {
            //
        } else {
            if(menuActive) {
                menuOpen();
                setMenuActive(false);
            } else {
                menuClose();
                setMenuActive(true);
            }
        }
    }

    (WinWidth > 768) && gsap.set(refMenuInner.current, { width: 'auto' });
    if (WinWidth <= 768 && menuActive) {
        menuClose();
    } else if(WinWidth <= 768 && !menuActive) {
        menuOpen();
    } else {
        //
    }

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
                                    (router.pathname == '/') ?
                                    <>
                                        <Scroll className={header.nav} to='feature' smooth={ true } duration={ 600 }>特徴</Scroll>
                                        <Scroll className={header.nav} to='contact' smooth={ true } duration={ 600 }>お問い合わせ</Scroll>
                                    </>
                                    :
                                    <>
                                        <Link href={`/#feature`} legacyBehavior>
                                            <a className={header.nav}>特徴</a>
                                        </Link>
                                        <Link href={`/#contact`} legacyBehavior>
                                            <a className={header.nav}>お問い合わせ</a>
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