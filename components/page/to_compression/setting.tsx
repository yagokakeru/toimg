/* eslint-disable @next/next/no-img-element */
// Dependencies
import { css, jsx } from '@emotion/react'

// Hooks
import { useEffect, useState } from 'react'
import useModal from '@/hooks/useModal'

// Recoil
import { useRecoilState } from 'recoil'
import { FileInfoList } from '@/recoil/globalState'

// Component
import Image from 'next/image'

// Function
import { fileChange } from '@/functions/img_comp/fileChange'

// Style
import Styles from './setting.module.scss'


export default function Setting({ fileId }: { fileId: number }) {
    /**
     * Setting
     */
    const [fileInfoList, setFileInfoList] = useRecoilState(FileInfoList);
    const [, setIsVisible] = useModal('to_webp');
    const [isScaleVisible, setIsScaleVisible] = useState(false);
    // const [aaa, setAaa] = useState<any[]>([{width: document.querySelector('#newFile')?.clientHeight, height: document.querySelector('#newFile')?.clientWidth}]);
    const [aaa, setAaa] = useState<any>('30');

    const modalContent = fileInfoList.filter((fileInfo) => fileInfo.id == fileId);
    const scaleStyle = modalContent[0].scale / 100;
    const rotateStyle = modalContent[0].rotate;
    const bgStyle = modalContent[0].bgSwitch;
    // let bbb:any[] = [{width: undefined, heigth: undefined}];


    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        // bbb = modalContent[0].rotate / 90 % 2 == 0 ? [{width: document.querySelector('#newFile')?.clientWidth, height: document.querySelector('#newFile')?.clientHeight}] : [{width: document.querySelector('#newFile')?.clientHeight, height: document.querySelector('#newFile')?.clientWidth}];
        // setAaa(bbb);
        // setTimeout(() => {
        //     const newFileDOM: any = document.querySelector('#newFile');
        //     const originalFile: any = document.querySelector('#originalFile');
        //     const bbb = modalContent[0].rotate / 90 % 2 == 0 ? [{width: newFileDOM.clientWidth, height: newFileDOM.clientHeight}] : [{width: newFileDOM.clientHeight, height: newFileDOM.clientWidth}];
        //     console.log(`width: ${newFileDOM.clientWidth}, height: ${newFileDOM.clientHeight}`);
        //     originalFile.style.width = `${bbb[0].width}px`;
        //     originalFile.style.height = `${bbb[0].height}px`;
        // }, 500)

    // eslint-disable-next-line react-hooks/exhaustive-deps

        const newFileW: any = document.querySelector('#newFile')?.clientWidth;
        const newFileH: any = document.querySelector('#newFile')?.clientHeight;
        const winW = innerWidth;
        const widthPercent = newFileW * (newFileW / newFileH) / winW * 100;
        const bbb = modalContent[0].rotate / 90 % 2 == 0 ? '30%' : `${widthPercent}%`;
        const asd = modalContent[0].rotate / 90 % 2 == 0 ? '横' : `縦`;
        console.log(`width: ${newFileW}`);
        console.log(`height: ${newFileH}`);
        // console.log(`ブラウザ: ${winW}`);
        // console.log(`アスペクト: ${newFileW / newFileH}`);
        // console.log(`パーセント: ${widthPercent}`);
        setAaa(bbb);

    }, [fileInfoList])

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

        // console.log(`width: ${newFileW}`);
        // console.log(`height: ${newFileH}`);
        // console.log(`アスペクト: ${(newFileW / newFileH)}`);
        // console.log(widthPercent);
        // setTimeout(() => {
        //     // console.log(document.querySelector('#newFile')?.clientHeight);
        //     // const bbb = modalContent[0].rotate / 90 % 2 == 0 ? [{width: document.querySelector('#newFile')?.clientHeight, height: document.querySelector('#newFile')?.clientWidth}] : [{width: document.querySelector('#newFile')?.clientWidth, height: document.querySelector('#newFile')?.clientHeight}];
        //     // setAaa(bbb);
        // }, 5000);
        // console.log(modalContent[0].rotate);
        // const bbb = modalContent[0].rotate / 90 % 2 == 0 ? [{width: document.querySelector('#newFile')?.clientHeight, height: document.querySelector('#newFile')?.clientWidth}] : [{width: document.querySelector('#newFile')?.clientWidth, height: document.querySelector('#newFile')?.clientHeight}];;
        // setAaa(bbb);
    }

    /**
     * Styles
     */
    const BeforeImg = css({
        // width: `${aaa[0].width}px`,
        // height: `${aaa[0].height}px`,
        // width: `${bbb[0].width}px`,
        // height: `${bbb[0].height}px`,
        width: aaa,
        transform: `scale(${scaleStyle}) rotate(${rotateStyle}deg)`,
    });

    const AfterImg = css({
        transform: `scale(${scaleStyle})`,
    });

    const SettingModal = css({
        '&::before': {
            backgroundColor: `rgba(var(${bgStyle}), .8)`
        }
    });



    /**
     * Render
     */
    return (
        <>
            <div className={Styles.setting_modal} css={SettingModal} onClick={scaleInputSwich}>
                <img className={Styles.img} id="newFile" css={AfterImg} src={modalContent[0].newFileUrl} alt='画像' />
                <img className={Styles.img} id="originalFile" css={BeforeImg} src={modalContent[0].originalFileUrl} alt='画像' />
                <div className={Styles.bar}>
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