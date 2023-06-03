// Component
import Link from 'next/link'
// import Image from 'next/image'
import ToolTip from './toolTip'

// Style
import product from './product.module.scss'

export default function Product() {
    return (
        <>
            <div className={product.container}>
                <h3 className={product.title}>Tools</h3>
                <div className={product.nav_inner}>
                    <Link className={product.nav} href={{ pathname: '/to_compression' }}>
                        {/* <Image className={product.nav_logo} src="/comp_logo.svg" alt="画像を圧縮" width={1} height={1} priority />
                        <p className={product.nav_text}>画像を圧縮</p> */}
                        <ToolTip tooltipText={'画像を圧縮'} src={'/comp_logo.svg'} />
                    </Link>
                    <Link className={product.nav} href={{ pathname: '/to_webp' }}>
                        {/* <Image className={product.nav_logo} src="/webp_logo.svg" alt="WebPに変換" width={1} height={1} priority />
                        <p className={product.nav_text}>WebPに変換</p> */}
                        <ToolTip tooltipText={'WebPに変換'} src={'/webp_logo.svg'} />
                    </Link>
                    {/* <Link className={product.nav} href={{ pathname: '/to_avif' }}> */}
                        {/* <Image className={product.nav_logo} src="/avif_logo.svg" alt="AVIFに変換" width={1} height={1} priority />
                        <p className={product.nav_text}>AVIFに変換</p> */}
                        {/* <ToolTip tooltipText={'AVIFに変換'} src={'/avif_logo.svg'} />
                    </Link> */}
                </div>
            </div>
        </>
    )
}