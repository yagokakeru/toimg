import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'
import Share from '@/components/ui/share/share'
// import Index from '@/components/page/to_compression/index'
import Main from '@/components/page/to_compression/main'

export default function ToCompression() {
    return (
        <>
            <Header />

            {/* <Index /> */}
            <Main />

            <Footer />

            <Share />
            <Product />
        </>
    )
}