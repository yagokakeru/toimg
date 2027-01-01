'use client'

// Next
import { useRouter } from 'next/navigation'

// Component
import Link from 'next/link'

// Style
import Styles from '@/components/ui/button/button.module.scss'

// Type
type Props = {
    text: string,
    href?: string,
    back?: boolean
}

export default function Button({ text, href, back = false }: Props) {
    /**
     * Setting
     */
    const router = useRouter();

    /**
     * Render
     */
    return (
        <>
            {(back) ? 
                <button className={Styles.btn} onClick={() => router.back()}>{text}</button>
                :
                <Link className={Styles.btn} href={{ pathname: href }}>{text}</Link>
            }
        </>
    )
}