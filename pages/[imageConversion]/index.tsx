// Next
import { useRouter } from 'next/router'

// Component
import Headmeta from '@/components/base/head'
import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'
import Share from '@/components/ui/share/share'
import Main from '@/components/page/to_compression/main'

export default function imageConversion() {
    /**
     * Setting
     */
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const router = useRouter();

    const path = String(router.query.imageConversion);

    let pageName;
    switch(path) {
        case 'to_compression':
            pageName = '画像を圧縮';
            break;
        case 'to_webp':
            pageName = 'WebPに変換';
            break;
        default:
    }

    /**
     * Render
     */
    return (
        <>
            <Headmeta pageName={pageName} pagePath={`/${path}/`} />
            <Header />

            <Main path={path} />

            <Footer />

            <Share path={path} />
            <Product />
        </>
    )
}