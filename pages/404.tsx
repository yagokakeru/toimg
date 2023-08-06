// Component
import Headmeta from '@/components/base/head'
import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'
import Index from '@/components/page/404'

export default function Custom404() {
    /**
     * Render
     */
    return(
        <>
            <Headmeta pageName={'404エラー'} pagePath={'/404'} />
            <Header />
            <Index />
            <Footer />
            <Product />
        </>
    );
}