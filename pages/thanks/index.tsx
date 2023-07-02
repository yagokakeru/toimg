// Component
import Headmeta from '@/components/base/head'
import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'
import Home from '@/components/page/thanks/index'

export default function Thanks() {
    /**
     * Render
     */
    return (
        <>
            <Headmeta pageName={'お問い合わせ完了'} pagePath={'/thanks'} />
            <Header />
            <Home />
            <Footer />
            <Product />
        </>
    )
}