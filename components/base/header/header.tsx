/* eslint-disable @next/next/no-img-element */

// React
import { useRef, useState } from 'react'

// Component
import Link from 'next/link'
import { Link as Scroll } from 'react-scroll'
import header from './header.module.scss'

// Dependencies
import { gsap } from 'gsap'

export default function Header() {
    /**
     * Setting
     */
    const [ menuActive, setMenuActive ] = useState(false);
    const refMenuInner = useRef<HTMLDivElement>(null);
    const refNavBox = useRef<HTMLDivElement>(null);

    /**
     * Function
     */
    function menuClick() {
        if(menuActive) {
            gsap.to(refMenuInner.current, .3, {
                width: '120px'
            });
            gsap.to(refNavBox.current, .3, {
                maxHeight: '122px'
            });

            setMenuActive(false);
        } else {
            gsap.to(refMenuInner.current, .3, {
                width: '56px'
            });
            gsap.to(refNavBox.current, .3, {
                maxHeight: '0px'
            });

            setMenuActive(true);
        }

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
                            <img className={header.logo} src="/header_logo.svg" alt="toimg" width={1} height={1} />
                        </Link>
                    </h1>

                    <div className={header.menu_inner} ref={refMenuInner} onClick={() => menuClick()}>
                        <div className= {header.menu_btn}>Menu</div>
                        <div className={header.nav_box} ref={refNavBox}>
                            <div className={header.nav_content_box}>
                                <Link className={header.nav} href={{ pathname: '/news' }}>お知らせ</Link>
                                <Scroll className={header.nav} to='feature' smooth={ true } duration={ 600 } offset={ -100 }>特徴</Scroll>
                                <Scroll className={header.nav} to='contact' smooth={ true } duration={ 600 } offset={ -100 }>お問い合わせ</Scroll>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}