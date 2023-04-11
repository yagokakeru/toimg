/* eslint-disable @next/next/no-img-element */
// Dependencies
import { css, jsx } from '@emotion/react'

// Hooks
import { useState } from 'react'
import useModal from '@/hooks/useModal'

// Recoil
import { useRecoilState } from 'recoil'
import { FileInfoList } from '@/recoil/globalState'

// Component
import Image from 'next/image'

// Function
import { fileChange } from '@/functions/img_comp/fileChange'
import { compBarDndStart } from '@/functions/img_comp/slideBar'

// Style
import Styles from './setting.module.scss'


export default function Setting({ fileId }: { fileId: number }) {
    /**
     * Setting
     */
    const [fileInfoList, setFileInfoList] = useRecoilState(FileInfoList);
    const [, setIsVisible] = useModal('to_webp');
    const [isScaleVisible, setIsScaleVisible] = useState(false);

    const modalContent = fileInfoList.filter((fileInfo) => fileInfo.id == fileId);
    const scaleStyle = modalContent[0].scale / 100;
    const rotateStyle = modalContent[0].rotate;
    const bgStyle = modalContent[0].bgSwitch;
    const widthStyle = modalContent[0].width;
    const barLeftStyle = modalContent[0].barLeft;
    const fileClipPathStyle = modalContent[0].fileClipPath;


    /**
     * Function
     */
    // スケール処理
    function scaleChange(event: any) {
        const scaleVal = Number(event.target.value);
        setFileInfoList((prevState) => prevState.map((obj) => (obj.id == fileId ? { ...obj, scale: scaleVal } : obj)));
    }

    function scaleUp() {
        const scaleVal = scaleMinMax(modalContent[0].scale + 5);
        setFileInfoList((prevState) => prevState.map((obj) => (obj.id == fileId ? { ...obj, scale: scaleVal } : obj)));
    }

    function scaleDown() {
        const scaleVal = scaleMinMax(modalContent[0].scale - 5);
        setFileInfoList((prevState) => prevState.map((obj) => (obj.id == fileId ? { ...obj, scale: scaleVal } : obj)));
    }

    function scaleMinMax(scaleNum: number): number {
        if (scaleNum > 10000) {
            return 10000;
        } else if (scaleNum < 1) {
            return 1;
        } else {
            return scaleNum;
        }
    }

    function scaleInputSwich(event: any) {
        const data = event.target.dataset.scaleVisible;

        if (data == 'true') {
            setIsScaleVisible(true);
        } else {
            setIsScaleVisible(false);
        }
    }

    // 背景切り替え処理
    function bgSwitch() {
        const nowBg = modalContent[0].bgSwitch == '--BLACK-RGB' ? '--WHITE-RGB' : '--BLACK-RGB';
        setFileInfoList((prevState) => prevState.map((obj) => (obj.id == fileId ? { ...obj, bgSwitch: nowBg } : obj)));
    }

    // 回転処理
    function rotate() {
        fileChange(modalContent, setFileInfoList, fileId);
    }


    /**
     * Styles
     */
    const BeforeImgWrap = css({
        clipPath: `inset(0 calc(100% - ${fileClipPathStyle}) 0 0)`,
    });

    const BeforeImg = css({
        // clipPath: `inset(0 0 0 ${fileClipPathStyle})`,
        // transform: `translate(-50%, -50%) scale(${scaleStyle}) rotate(${rotateStyle}deg)`,
        transform: `scale(${scaleStyle}) rotate(${rotateStyle}deg)`,
        width: `${widthStyle}%`,
    });

    const AfterImgWrap = css({
        clipPath: `inset(0 0 0 ${fileClipPathStyle})`,
    });

    const AfterImg = css({
        // clipPath: `inset(0 calc(100% - ${fileClipPathStyle}) 0 0)`,
        // transform: `translate(-50%, -50%) scale(${scaleStyle})`,
        transform: `scale(${scaleStyle})`,
    });

    const SettingModal = css({
        '&::before': {
            backgroundColor: `rgba(var(${bgStyle}), .8)`
        }
    });

    const Bar = css({
        left: barLeftStyle,
    });


    /**
     * Render
     */
    return (
        <>
            <div className={Styles.setting_modal} css={SettingModal} onClick={scaleInputSwich}>
                <div className={Styles.img_wrap} css={AfterImgWrap}>
                    <img className={Styles.img} css={AfterImg} src={modalContent[0].newFileUrl} alt='画像' />
                </div>
                <div className={Styles.img_wrap} css={BeforeImgWrap}>
                    <img className={Styles.img} css={BeforeImg} src={modalContent[0].originalFileUrl} alt='画像' />
                </div>
                <div
                    className={Styles.bar}
                    css={Bar}
                    onMouseDown={compBarDndStart(fileId, setFileInfoList)}
                >
                    <Image className={Styles.icon} src="/comp_bar_icon.svg" alt='<>' width={1} height={1} priority />
                </div>
                <div className={Styles.close} onClick={() => setIsVisible(0)}>
                    <Image className={Styles.icon} src="/delete_icon.svg" alt='×' width={1} height={1} priority />
                </div>
                <p className={Styles.before_text}>{modalContent[0].originFileType}</p>
                <p className={Styles.after_text}>WEBP</p>
                <div className={Styles.menu}>
                    <div className={Styles.box}>
                        <div className={Styles.btn} onClick={scaleUp}>
                            <Image className={Styles.icon} src="/plus_icon.svg" alt='+' width={1} height={1} priority />
                            <p className={Styles.title}>拡大</p>
                        </div>
                        <label className={Styles.label}>
                            {!isScaleVisible && <p className={Styles.text} data-scale-visible='true'>{modalContent[0].scale}<span>%</span></p>}
                            {isScaleVisible && <input className={Styles.input} name="scale" type="number" min={1} max={10000} step={1} onChange={scaleChange} value={modalContent[0].scale} data-scale-visible='true' />}
                        </label>
                        <div className={Styles.btn} onClick={scaleDown}>
                            <Image className={Styles.icon} src="/minus_icon.svg" alt='-' width={1} height={1} priority />
                            <p className={Styles.title}>縮小</p>
                        </div>
                    </div>
                    <div className={Styles.box}>
                        <div className={Styles.btn} onClick={rotate}>
                            <Image className={Styles.icon} src="/rotate_icon.svg" alt='回転' width={1} height={1} priority />
                            <p className={Styles.title}>回転</p>
                        </div>
                        <div className={Styles.btn} onClick={bgSwitch}>
                            <Image className={Styles.icon} src="/background_icon.svg" alt='背景切り替え' width={1} height={1} priority />
                            <p className={Styles.title}>背景切り替え</p>
                        </div>
                    </div>
                    <div className={Styles.box}>
                        <a className={`${Styles.btn} ${Styles.gray}`} href={modalContent[0].newFileUrl} download={modalContent[0].newFileName}>
                            <Image className={Styles.icon} src="/download_gray_icon.svg" alt='個別でダウンロード' width={1} height={1} priority />
                            <p className={Styles.title}>個別でダウンロード</p>
                        </a>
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
                            <p className={Styles.text}>{modalContent[0].originFileType}</p>
                            <p className={Styles.size}>{modalContent[0].originFileSize}</p>
                        </div>
                        <Image className={Styles.arrow} src="/right_arrow_white_icon.svg" alt="☛" width={5} height={4} priority />
                        <div className={Styles.data}>
                            <p className={Styles.text}>WEBP</p>
                            <p className={Styles.size}>{modalContent[0].newFileSize}</p>
                        </div>
                        <p className={Styles.ratio}>{modalContent[0].compressionRatio}%</p>
                    </div>
                </div>
            </div>
        </>
    )
}