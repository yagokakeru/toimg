/** @jsxImportSource @emotion/react */
// Dependencies
import { css, jsx } from '@emotion/react'

// Hooks
import { useLayoutEffect, useRef, useState } from 'react'
import useModal from '@/hooks/useModal'
import useWindowSize from '@/hooks/useWindowSize'

// jotai
import { useAtom } from 'jotai'
import { FileInfoList } from '@/store/globalState'

// Component
import Image from "next/image"
import ToolTip from './toolTip'

// Function
import { fileChange } from '@/functions/img_comp/fileChange'
import { compBarDndStart, compBarTouchStart } from '@/functions/img_comp/slideBar'
import { scaleChange, scaleBlur, scaleUp, scaleDown, scaleMousewheel, scaleInputSwich, scaleMinMax } from '@/functions/img_comp/scale'
import { bgSwitch } from '@/functions/img_comp/bgSwitch'
import { qualityUpdate, qualityBlur, qualityMinMax } from '@/functions/img_comp/quality'
import { fileTypeJudgment } from '@/functions/img_comp/fileType'

// Dependencies
import { gsap } from 'gsap'

// Style
import Styles from './setting.module.scss'

// Type
type Props = {
    fileId: number,
    pageInfo: {
        title: string,
        logo: string,
        compType: string,
        firstQuality: number,
    },
}

function statusOpen(target: HTMLDivElement | null) {
    gsap.to(target, { duration: .3, xPercent: 100 });
}

function statusClose(target: HTMLDivElement | null) {
    gsap.to(target, { duration: .3, xPercent: 0 });
}

export default function Setting({ fileId, pageInfo }: Props) {
    /**
     * Setting
     */
    const [fileInfoList, setFileInfoList] = useAtom(FileInfoList);
    const [, setIsVisible] = useModal();
    const [ WinWidth ] = useWindowSize();
    const [isScaleVisible, setIsScaleVisible] = useState(false);
    const [isStatusActive, setIsStatusActive] = useState(false);
    const refStatus = useRef<HTMLDivElement>(null);

    const modalContent = fileInfoList.filter((fileInfo) => fileInfo.id == fileId);
    const scaleStyle = scaleMinMax(Number(modalContent[0].scale)) / 100;
    const rotateStyle = modalContent[0].rotate;
    const bgStyle = modalContent[0].bgSwitch;
    const widthStyle = modalContent[0].width;
    const barLeftStyle = modalContent[0].barLeft;
    const fileClipPathStyle = modalContent[0].fileClipPath;
    const qualityStyle = qualityMinMax(Number(modalContent[0].quality));

    /**
     * Function
     */
    function statusClick() {
        if (WinWidth > 1024) {
            //
        } else {
            if(isStatusActive) {
                statusOpen(refStatus.current);
                setIsStatusActive(false);
            } else {
                statusClose(refStatus.current);
                setIsStatusActive(true);
            }
        }
    }

    /**
     * Animation
     */
    useLayoutEffect(() => {
        // 画面幅の取得前は何もしない
        if (WinWidth === 0) return;

        if (WinWidth > 1024) {
            gsap.set(refStatus.current, { xPercent: 0 });
        } else if (isStatusActive) {
            statusClose(refStatus.current);
        } else if (WinWidth <= 768) {
            statusOpen(refStatus.current);
        }
    }, [WinWidth, isStatusActive]);

    /**
     * Styles
     */
    const BeforeImgWrap = css({
        clipPath: `inset(0 calc(100% - ${fileClipPathStyle}) 0 0)`,
    });

    const BeforeImg = css({
        transform: `translate(-50%, -50%) scale(${scaleStyle}) rotate(${rotateStyle}deg)`,
        width: `${widthStyle}%`,
    });

    const AfterImgWrap = css({
        clipPath: `inset(0 0 0 ${fileClipPathStyle})`,
    });

    const AfterImg = css({
        transform: `translate(-50%, -50%) scale(${scaleStyle})`,
    });

    const SettingModal = css({
        '&::before': {
            backgroundColor: `rgba(var(${bgStyle}), .8)`
        }
    });

    const Bar = css({
        left: barLeftStyle,
    });

    const Range = css({
        background: `linear-gradient(to right, var(--COMP-MAIN) ${qualityStyle}%, var(--WHITE) ${qualityStyle}% 100%)`
    })


    /**
     * Render
     */
    return (
        <>
            <div
                className={Styles.setting_modal}
                css={SettingModal}
                onClick={(event) => {
                    if (event.target instanceof HTMLElement) {
                        scaleInputSwich(event.target.dataset.scaleVisible, setIsScaleVisible);
                    }
                }}
                onWheel={(event) => scaleMousewheel(event.deltaY, modalContent[0].scale, setFileInfoList, fileId)}
            >
                <div className={Styles.img_wrap} css={AfterImgWrap}>
                    <Image
                        className={Styles.img}
                        css={AfterImg}
                        src={modalContent[0].newFileUrl}
                        width={1}
                        height={1}
                        alt='画像'
                        style={{
                            maxWidth: "100%",
                            height: "auto"
                        }} />
                </div>
                <div className={Styles.img_wrap} css={BeforeImgWrap}>
                    <Image
                        className={Styles.img}
                        css={BeforeImg}
                        src={modalContent[0].originalFileUrl}
                        width={1}
                        height={1}
                        alt='画像'
                        style={{
                            maxWidth: "100%",
                            height: "auto"
                        }} />
                </div>
                <div
                    className={Styles.bar}
                    css={Bar}
                    onMouseDown={compBarDndStart(fileId, setFileInfoList)}
                    onTouchStart={compBarTouchStart(fileId, setFileInfoList)}
                >
                    <Image
                        className={Styles.icon}
                        src="/comp_bar_icon.svg"
                        alt='<>'
                        width={1}
                        height={1}
                     />
                </div>
                <div className={Styles.close} onClick={() => setIsVisible(0)}>
                    <Image
                        className={Styles.icon}
                        src="/delete_icon.svg"
                        alt='×'
                        width={1}
                        height={1}
                        style={{
                            maxWidth: "100%",
                            height: "auto"
                        }} />
                </div>
                <p className={Styles.before_text}>{modalContent[0].originFileType}</p>
                <p className={Styles.after_text}>{(pageInfo.compType == 'to-compression') ? '変換後' : fileTypeJudgment(pageInfo.compType)}</p>
                <div className={Styles.menu}>
                    <div className={Styles.box}>
                        <div className={Styles.btn} onClick={() => scaleUp(modalContent[0].scale, setFileInfoList, fileId)}>
                            <ToolTip tooltipText={'拡大'} src={'/plus_icon.svg'} />
                        </div>
                        <label className={Styles.label}>
                            {!isScaleVisible && <p className={Styles.text} data-scale-visible='true'>{modalContent[0].scale}<span>%</span></p>}
                            {isScaleVisible && <input className={Styles.input} name="scale" type="number" min={1} max={10000} step={1} onChange={(event) => scaleChange(event.target.value,setFileInfoList, fileId)} onBlur={(event) => scaleBlur(event.target.value,setFileInfoList, fileId)} value={modalContent[0].scale} data-scale-visible='true' />}
                        </label>
                        <div className={Styles.btn} onClick={() => scaleDown(modalContent[0].scale, setFileInfoList, fileId)}>
                            <ToolTip tooltipText={'縮小'} src={'/minus_icon.svg'} />
                        </div>
                    </div>
                    <div className={Styles.box}>
                        <div className={Styles.btn} onClick={() => fileChange(modalContent, setFileInfoList, fileId)}>
                            <ToolTip tooltipText={'回転'} src={'/rotate_icon.svg'} />
                        </div>
                        <div className={Styles.btn} onClick={() => bgSwitch(modalContent[0].bgSwitch, setFileInfoList, fileId)}>
                            <ToolTip tooltipText={'背景切り替え'} src={'/background_icon.svg'} />
                        </div>
                    </div>
                    <div className={Styles.box}>
                        <a className={`${Styles.btn} ${Styles.gray}`} href={modalContent[0].newFileUrl} download={modalContent[0].newFileName}>
                            <ToolTip tooltipText={'個別でダウンロード'} src={'/download_gray_icon.svg'} />
                        </a>
                    </div>
                </div>
                <div className={Styles.status} ref={refStatus}>
                    <div className={Styles.quality}>
                        <p className={Styles.text}>クオリティ：</p>
                        <label className={Styles.label}>
                            <input
                                className={Styles.input}
                                type="number"
                                name="quality"
                                min="1"
                                max="100"
                                step="1"
                                value={modalContent[0].quality}
                                onChange={(event) => qualityUpdate(event.target.value, modalContent, setFileInfoList, fileId, pageInfo.compType)}
                                onBlur={(event) => {qualityBlur(event.target.value, modalContent, setFileInfoList, fileId, pageInfo.compType)}}
                            />
                        </label>
                        <input
                            className={Styles.range}
                            css={Range}
                            type="range"
                            name="quality"
                            min="1"
                            max="100"
                            step="1"
                            value={qualityMinMax(Number(modalContent[0].quality))}
                            onChange={(event) => qualityUpdate(event.target.value, modalContent, setFileInfoList, fileId, pageInfo.compType)}
                        />
                    </div>
                    <div className={Styles.result}>
                        <div className={Styles.data}>
                            <p className={Styles.text}>{modalContent[0].originFileType}</p>
                            <p className={Styles.size}>{modalContent[0].originFileSize}</p>
                        </div>
                        <Image
                            className={Styles.arrow}
                            src="/right_arrow_white_icon.svg"
                            alt="☛"
                            width={5}
                            height={4}
                            style={{
                                maxWidth: "100%",
                                height: "auto"
                            }} />
                        <div className={Styles.data}>
                            <p className={Styles.text}>{(pageInfo.compType == 'to-compression') ? '変換後' : fileTypeJudgment(pageInfo.compType)}</p>
                            <p className={Styles.size}>{modalContent[0].newFileSize}</p>
                        </div>
                        <p className={Styles.ratio}>{modalContent[0].compressionRatio}%</p>
                    </div>
                    <div className={Styles.switch_btn} onClick={statusClick}></div>
                </div>
            </div>
        </>
    );
}