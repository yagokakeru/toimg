// Component
import Headmeta from '@/components/base/head'
import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'
import Contents from '@/components/page/home/index'


export default function Home() {
	/**
     * Render
     */
	return (
		<>
			<Headmeta pageName={undefined} pagePath={'/'} />
			<Header />
			<Contents />
			<Footer />
			<Product />
		</>
	)
}
