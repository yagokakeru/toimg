// cssファイルの管理方法：https://zenn.dev/necscat/articles/d5d9b7a3f859d7#css%E3%83%95%E3%82%A1%E3%82%A4%E3%83%AB%E3%81%AE%E7%AE%A1%E7%90%86%E6%96%B9%E6%B3%95

import Header from '@/components/base/header/header'
import Footer from '@/components/base/footer/footer'
import Product from '@/components/base/product/product'
import Contents from '@/components/page/home/index'


export default function Home() {
	return (
		<>
			<Header />

			<Contents />

			<Footer />
			<Product />
		</>
	)
}
