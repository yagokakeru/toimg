// Next
import { useRouter } from 'next/router'

// Component
import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'
import Share from '@/components/ui/share/share'
import Main from '@/components/page/to_compression/main'

export default function imageConversion() {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const router = useRouter();

    const path = String(router.query.imageConversion);

    return (
        <>
            <Header />

            <Main path={path} />

            <Footer />

            <Share path={path} />
            <Product />
        </>
    )
}