/* eslint-disable @next/next/no-img-element */
// React
import { useRef } from 'react'

// Component
// import Image from 'next/image'

// Style
import product from './product.module.scss'

// Type
type Props = {
    tooltipText: string,
    src: string,
}

export default function ToolTip(props: Props) {
    const ref = useRef<HTMLDivElement>(null);

    const handleMouseEnter = () => {
        if (!ref.current) return;
        ref.current.style.opacity = '1';
        ref.current.style.visibility = 'visible';
    };

    const handleMouseLeave = () => {
        if (!ref.current) return;
        ref.current.style.opacity = '0';
        ref.current.style.visibility = 'hidden';
    };

    return (
        <>
            {/* <Image className={product.nav_logo} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} src={props.src} alt={props.tooltipText} width={1} height={1} priority /> */}
            <img className={product.nav_logo} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} src={props.src} alt={props.tooltipText} width={1} height={1} />
            <p className={product.nav_text} ref={ref}>{props.tooltipText}</p>
        </>
    )
}