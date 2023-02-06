import Link from 'next/link';
import { Link as Scroll } from 'react-scroll';

export default function Header() {
    return (
        <>
            <header>
                

                <Link href={{ pathname: '/news' }}>お知らせ</Link>
                <Scroll to='feature' smooth={ true } duration={ 600 } offset={ -100 }>特徴</Scroll>
                <Scroll to='plan' smooth={ true } duration={ 600 } offset={ -100 }>プラン</Scroll>
                <Link href={{ pathname: '/faq' }}>よくある質問</Link>
                <Scroll to='contact' smooth={ true } duration={ 600 } offset={ -100 }>お問い合わせ</Scroll>
            </header>
        </>
    )
}