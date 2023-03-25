import Image from 'next/image'
import useModal from '@/hooks/useModal'

import Styles from './setting.module.scss'


export default function Setting() {
    const [ , setIsVisible ] = useModal('faq');
    return (
        <>
            <div className={Styles.setting_modal}>
                <Image className={Styles.img} src="/sample01.jpg" alt='画像' width={16} height={11} priority />
                <div className={Styles.bar}>
                    <Image className={Styles.icon} src="/comp_bar_icon.svg" alt='<>' width={1} height={1} priority />
                </div>
                <div className={Styles.close} onClick={() => setIsVisible(false)}>
                    <Image className={Styles.icon} src="/delete_icon.svg" alt='×' width={1} height={1} priority />
                </div>
                <p className={Styles.before_text}>変換前</p>
                <p className={Styles.after_text}>変換後</p>
                <div className={Styles.menu}>
                    <div className={Styles.box}>
                        <div className={Styles.btn}>
                            <Image className={Styles.icon} src="/plus_icon.svg" alt='+' width={1} height={1} priority />
                            <p className={Styles.title}>拡大</p>
                        </div>
                        <label className={Styles.label}>
                            <input className={Styles.input} name="scale" type="number" />
                            <p className={Styles.text}>%</p>
                        </label>
                        <div className={Styles.btn}>
                            <Image className={Styles.icon} src="/minus_icon.svg" alt='-' width={1} height={1} priority />
                            <p className={Styles.title}>縮小</p>
                        </div>
                    </div>
                    <div className={Styles.box}>
                        <div className={Styles.btn}>
                            <Image className={Styles.icon} src="/rotate_icon.svg" alt='回転' width={1} height={1} priority />
                            <p className={Styles.title}>回転</p>
                        </div>
                        <div className={Styles.btn}>
                            <Image className={Styles.icon} src="/background_icon.svg" alt='背景切り替え' width={1} height={1} priority />
                            <p className={Styles.title}>背景切り替え</p>
                        </div>
                    </div>
                    <div className={Styles.box}>
                        <div className={`${Styles.btn} ${Styles.gray}`}>
                            <Image className={Styles.icon} src="/download_gray_icon.svg" alt='個別でダウンロード' width={1} height={1} priority />
                            <p className={Styles.title}>個別でダウンロード</p>
                        </div>
                    </div>
                </div>
                <div className={Styles.status}>
                    <div className={Styles.quality}>
                        <p className={Styles.text}>クオリティ：</p>
                        <input className={Styles.input} type="number" name="quality" />
                        <input className={Styles.range} type="range" name="quality" min="1" max="100" step="1" />
                    </div>
                    <div className={Styles.result}>
                        <div className={Styles.data}>
                            <p className={Styles.text}>変換前</p>
                            <p className={Styles.size}>80KB</p>
                        </div>
                        <Image className={Styles.arrow} src="/right_arrow_white_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.data}>
                            <p className={Styles.text}>変換後</p>
                            <p className={Styles.size}>5KB</p>
                        </div>
                        <p className={Styles.ratio}>-95%</p>
                    </div>
                </div>
            </div>
        </>
    )
}