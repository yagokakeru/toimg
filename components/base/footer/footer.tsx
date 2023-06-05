/* eslint-disable @next/next/no-img-element */

// Component
import Link from 'next/link';
import { Link as Scroll } from 'react-scroll';

// Style
import Styles from './footer.module.scss';

export default function Footer() {
    /**
     * Render
     */
    return (
        <>
            <footer className={Styles.container}>
                <div className={Styles.wrap}>
                    <div className={Styles.bottom_inner}>
                        <Link href={{ pathname: '/' }}>
                            <img className={Styles.logo} src="/footer_logo.svg" alt="toimg" width={18} height={5} />
                        </Link>
                        <div className={Styles.menu_list}>
                            <Link className={Styles.menu} href={{ pathname: '/news' }}>お知らせ</Link>
                            <Scroll className={Styles.menu} to='feature' smooth={ true } duration={ 600 } offset={ -100 }>特徴</Scroll>
                            <Scroll className={Styles.menu} to='contact' smooth={ true } duration={ 600 } offset={ -100 }>お問い合わせ</Scroll>
                        </div>
                        <p className={Styles.copyright}>© 2023 toimg. All rights reserved</p>
                    </div>
                </div>
            </footer>
        </>
    )
}