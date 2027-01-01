'use client'

// Component
import Link from 'next/link'
import ToolTip from './toolTip'

// Style
import product from './product.module.scss'

export default function Product() {
    return (
        <>
            <div className={product.container}>
                <h3 className={product.title}>Tools</h3>
                <div className={product.nav_inner}>
                    <Link className={product.nav} href={{ pathname: '/to-compression' }}>
                        <ToolTip tooltipText={'画像を圧縮'} src={'/comp_logo.svg'} />
                    </Link>
                    <Link className={product.nav} href={{ pathname: '/to-webp' }}>
                        <ToolTip tooltipText={'WebPに変換'} src={'/webp_logo.svg'} />
                    </Link>
                </div>
            </div>
        </>
    )
}