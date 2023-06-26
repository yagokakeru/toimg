// Component
import Headmeta from '@/components/base/head'
import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'
import Button from '@/components/ui/button/button'

export default function Thanks() {
    /**
     * Render
     */
    return (
        <>
            <Headmeta pageName={'お問い合わせ完了'} pagePath={'/thanks'} />
            <Header />
            お問い合わせありがとう😃
            <Button text={'Back Page'} back={true} />
            <Footer />
            <Product />
        </>
    )
}