// Style
import Styles from '@/components/page/home/feature.module.scss'

export default function Feature() {
    /**
     * Render
     */
    return (
        <>
            <section className={Styles.section} id="feature">
                <div className={Styles.container}>
                    <p className={Styles.title}>特徴</p>
                </div>
            </section>
        </>
    )
}