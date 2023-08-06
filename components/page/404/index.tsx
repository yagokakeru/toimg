// Component
import Button from '@/components/ui/button/button'

// Style
import Styles from '@/components/page/404/index.module.scss';

export default function Index() {
    /**
     * Render
     */
    return(
        <>
            <section className={Styles.section}>
                <div className={Styles.container}>
                    <p className={Styles.title}>404</p>
                    <p className={Styles.text}>Not Found</p>
                    <Button text='Top Page' href='/' />
                </div>
            </section>
        </>
    );
}