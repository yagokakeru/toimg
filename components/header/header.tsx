import Link from 'next/link'
import Image from 'next/image'
import { Link as Scroll } from 'react-scroll'

import header from './header.module.scss'

export default function Header() {
    return (
        <>
            <header className={header.container}>
                <div className={header.wrap}>
                    <h1>
                        <Link className={header.logo_inner} href={{ pathname: '/' }}>
                            <Image className={header.logo} src="/header_logo.svg" alt="toimg" width={1} height={1} priority />
                        </Link>
                    </h1>

                    <Link className={header.nav} href={{ pathname: '/news' }}>お知らせ</Link>
                    <Scroll className={header.nav} to='feature' smooth={ true } duration={ 600 } offset={ -100 }>特徴</Scroll>
                    <Scroll className={header.nav} to='plan' smooth={ true } duration={ 600 } offset={ -100 }>プラン</Scroll>
                    <Link className={header.nav} href={{ pathname: '/faq' }}>よくある質問</Link>
                    <Scroll className={header.nav} to='contact' smooth={ true } duration={ 600 } offset={ -100 }>お問い合わせ</Scroll>

                    <div className={header.btn_inner}>
                        <Link className={header.btn} href={{ pathname: '' }}>ログイン</Link>
                        <Link className={header.btn} href={{ pathname: '' }}>EN</Link>
                    </div>
                </div>
            </header>
        </>
    )
}