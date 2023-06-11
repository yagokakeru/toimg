// Component
import Link from 'next/link'

// Style
import Styles from '@/components/ui/button/button.module.scss'

// Type
type Props = {
    text: string,
    href: string,
}

export default function Button({ text, href }: Props) {
    /**
     * Render
     */
    return <Link className={Styles.btn} href={{ pathname: href }}>{text}</Link>;
}