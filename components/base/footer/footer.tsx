/* eslint-disable @next/next/no-img-element */
// import Image from 'next/image'
import Link from 'next/link';
import { Link as Scroll } from 'react-scroll';

import Styles from './footer.module.scss';

export default function Footer() {
    return (
        <>
            <footer className={Styles.container}>
                <div className={Styles.wrap}>
                    {/* <div className={Styles.title_inner}>
                        <h2 className={Styles.title}>Premiumプランを<br />はじめよう！</h2>
                        <Link className={Styles.title_btn} href={{ pathname: '/' }}>はじめる</Link>
                    </div> */}
                    <div className={Styles.bottom_inner}>
                        <Link href={{ pathname: '/' }}>
                            {/* <Image className={Styles.logo} src="/footer_logo.svg" alt="toimg" width={18} height={5} priority /> */}
                            <img className={Styles.logo} src="/footer_logo.svg" alt="toimg" width={18} height={5} />
                        </Link>
                        <div className={Styles.menu_list}>
                            <Link className={Styles.menu} href={{ pathname: '/news' }}>お知らせ</Link>
                            <Scroll className={Styles.menu} to='feature' smooth={ true } duration={ 600 } offset={ -100 }>特徴</Scroll>
                            {/* <Scroll className={Styles.menu} to='plan' smooth={ true } duration={ 600 } offset={ -100 }>プラン</Scroll>
                            <Link className={Styles.menu} href={{ pathname: '/faq' }}>よくある質問</Link> */}
                            <Scroll className={Styles.menu} to='contact' smooth={ true } duration={ 600 } offset={ -100 }>お問い合わせ</Scroll>
                        </div>
                        <p className={Styles.copyright}>© 2023 toimg. All rights reserved</p>
                    </div>
                </div>
            </footer>
        </>
    )
}