// env
export const adClient = process.env.NEXT_PUBLIC_AD_CLIENT!
export const adFormat = process.env.NEXT_PUBLIC_AD_FORMAT!

// Hooks
import { useEffect } from 'react'
import { useRouter } from 'next/router'
import useModal from '@/hooks/useModal'
import useWindowSize from '@/hooks/useWindowSize'

// Recoil
import { useRecoilState } from 'recoil'
import { DraggingStart, SelectFiles, FileInfoList } from '@/recoil/globalState'

// Component
import Image from "next/image"
import Setting from '@/components/page/to_compression/setting'
import GoogleAdsense from '@/components/ui/googleAdsense/googleAdsense'

// Function
import { dragover, dragleave, fileSelect } from '@/functions/img_comp/dnd'
import { fileConversion } from '@/functions/img_comp/fileConversion'
import { fileDelete, fileAllDelete } from '@/functions/img_comp/fileDelete'
import { zipDownload } from '@/functions/img_comp/zipDownload'
import { fileTypeJudgment } from '@/functions/img_comp/fileType'

// Style
import Styles from './main.module.scss'

// Type
type Props = {
    path: string
}

export default function Main({ path }: Props) {
    /**
     * Setting
     */
    const router = useRouter();
    const [ draggingStart ] = useRecoilState(DraggingStart);
    const [ selectFiles, setSelectFiles ] = useRecoilState(SelectFiles);
    const [ fileInfoList, setFileInfoList ] = useRecoilState(FileInfoList);
    const [ WinWidth ] = useWindowSize();
    const [ isVisible, setIsVisible ] = useModal('to_webp');
    let pageInfo = {
        title: '',
        logo: '',
        compType: '',
        firstQuality: 0,
    };

    const root = (process.browser) && document.querySelector(':root') as any;
    switch(path) {
        case 'to-compression':
            root.style?.setProperty('--COMP-MAIN', '#1A4CA7');
            root.style?.setProperty('--COMP-DARK', '#050F21');
            root.style?.setProperty('--COMP-LIGTH', '#E6EAF2');
            root.style?.setProperty('--COMP-MAIN-RGB', '26, 76, 167');
            pageInfo = {
                title: '画像を圧縮',
                logo: '/comp_logo.svg',
                compType: path,
                firstQuality: 0.65,
            };
            break;
        case 'to-webp':
            root.style?.setProperty('--COMP-MAIN', '#2EA71A');
            root.style?.setProperty('--COMP-DARK', '#092105');
            root.style?.setProperty('--COMP-LIGTH', '#E8F2E6');
            root.style?.setProperty('--COMP-MAIN-RGB', '46, 167, 26');
            pageInfo = {
                title: 'WebPに変換',
                logo: '/webp_logo.svg',
                compType: 'image/webp',
                firstQuality: 0.75,
            };
            break;
        default:
    }

    /**
     * UseEffect
     */
    useEffect(() => {
        fileConversion(selectFiles, fileInfoList, setFileInfoList, pageInfo.compType, pageInfo.firstQuality);

        // 再レンダリング時にファイルが追加されないよう処理が終わったら空にしておく
        if(selectFiles.length !== 0){
            setSelectFiles([]);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectFiles]);
    
    useEffect(() => {
        setFileInfoList([]);
    }, [router.query.imageConversion, setFileInfoList]);

    /**
     * Render
     */
    return (
        <>
            <section
                className={Styles.section}
                onDragOver={dragover()}
                onDragLeave={dragleave()}
                onDrop={fileSelect()}
            >
                <div className={Styles.title_wrap}>
                    <Image
                        className={Styles.title_img}
                        src={pageInfo.logo}
                        alt={pageInfo.title}
                        width={1}
                        height={1}
                        style={{
                            maxWidth: "100%",
                            height: "auto"
                        }} />
                    <h1 className={Styles.title}>{pageInfo.title}</h1>
                </div>
                <p className={Styles.sub_title}>JPG/PNG/GIF/SVGに対応</p>

                {(fileInfoList.length < 1) &&
                <>
                    <div className={Styles.default_container}>
                        <p className={Styles.drag_text}>画像をドラッグ＆ドロップ</p>
                        <p className={Styles.drag_sub_text}>もしくは</p>
                        <label className={Styles.btn}>
                            画像を選択
                            <input className={Styles.input} name="myFile[]" type="file" accept=".png, .jpg, .jpeg, .gif, .svg" multiple onChange={fileSelect()} />
                        </label>
                        <div className={Styles.default_center_ads}>
                            <GoogleAdsense client={adClient} slot={adFormat} style={{display:'block', marginRight: 'auto', marginLeft: 'auto', width: '90%', maxWidth: '728px', height: '90px'}} />
                        </div>
                    </div>

                    {(WinWidth >= 769) &&
                        <>
                            <div className={Styles.default_left_ads}>
                                <GoogleAdsense client={adClient} slot={adFormat} style={{display:'block', width: '250px', maxWidth: '250px', height: '250px'}} />
                            </div>
                            <div className={Styles.default_rigth_ads}>
                                <GoogleAdsense client={adClient} slot={adFormat} style={{display:'block', width: '250px', maxWidth: '250px', height: '250px'}} />
                            </div>
                        </>
                    }

                </>

                }

                {(fileInfoList.length >= 1) && 
                    <div className={Styles.select_container}>
                        <div className={Styles.btn_wrap}>
                            <button className={Styles.btn} onClick={() => fileAllDelete(setFileInfoList)}>
                                <Image
                                    className={Styles.btn_img}
                                    src="/delete_icon.svg"
                                    alt="すべて削除"
                                    width={1}
                                    height={1}
                                    style={{
                                        maxWidth: "100%",
                                        height: "auto"
                                    }} />
                                <p className={Styles.btn_text}>すべて削除</p>
                            </button>
                            <label className={Styles.btn}>
                                <Image
                                    className={Styles.btn_img}
                                    src="/plus_icon.svg"
                                    alt="画像を追加"
                                    width={1}
                                    height={1}
                                    style={{
                                        maxWidth: "100%",
                                        height: "auto"
                                    }} />
                                <p className={Styles.btn_text}>画像を追加</p>
                                <p className={Styles.btn_number}>{fileInfoList.length}</p>
                                <input className={Styles.input} name="File[]" type="file" accept=".png, .jpg, .jpeg, .gif, .svg" multiple onChange={fileSelect()} />
                            </label>
                            <button className={Styles.btn} onClick={() => zipDownload(fileInfoList, pageInfo.compType)}>
                                <Image
                                    className={Styles.btn_img}
                                    src="/download_white_icon.svg"
                                    alt="一括ダウンロード"
                                    width={1}
                                    height={1}
                                    style={{
                                        maxWidth: "100%",
                                        height: "auto"
                                    }} />
                                <p className={Styles.btn_text}>一括ダウンロード</p>
                            </button>
                        </div>

                        <div className={Styles.file_wrap}>
                            {fileInfoList.map((fileInfo, index) => (
                                <div className={Styles.file_inner} key={index}>
                                    <div className={Styles.file_btn_box}>
                                        <div className={Styles.file_btn} onClick={() => setIsVisible(fileInfo.id)}>
                                            <Image
                                                className={Styles.file_btn_img}
                                                src="/setting_icon.svg"
                                                alt="詳細設定"
                                                width={1}
                                                height={1}
                                                style={{
                                                    maxWidth: "100%",
                                                    height: "auto"
                                                }} />
                                        </div>
                                        <a className={Styles.file_btn} href={fileInfo.newFileUrl} download={fileInfo.newFileName}>
                                            <Image
                                                className={Styles.file_btn_img}
                                                src="/download_gray_icon.svg"
                                                alt="個別ダウンロード"
                                                width={1}
                                                height={1}
                                                style={{
                                                    maxWidth: "100%",
                                                    height: "auto"
                                                }} />
                                        </a>
                                        <div className={Styles.file_btn} onClick={() => fileDelete(fileInfo.id, fileInfoList, setFileInfoList)}>
                                            <Image
                                                className={Styles.file_btn_img}
                                                src="/delete_icon.svg"
                                                alt="削除"
                                                width={1}
                                                height={1}
                                                style={{
                                                    maxWidth: "100%",
                                                    height: "auto"
                                                }} />
                                        </div>
                                    </div>
                                    <Image
                                        className={Styles.file_img}
                                        src={fileInfo.newFileUrl}
                                        alt="ファイル"
                                        width={16}
                                        height={11}
                                        style={{
                                            maxWidth: "100%",
                                            height: "auto"
                                        }} />
                                    <div className={Styles.file_info_box}>
                                        <div className={Styles.file_info_data}>
                                            <p className={Styles.file_info_data_text}>{fileInfo.originFileType}</p>
                                            <p className={Styles.file_info_data_size}>{fileInfo.originFileSize}</p>
                                        </div>
                                        <Image
                                            className={Styles.file_info_data_arrow}
                                            src="/right_arrow_gray_icon.svg"
                                            alt="☛"
                                            width={5}
                                            height={4}
                                            style={{
                                                maxWidth: "100%",
                                                height: "auto"
                                            }} />
                                        <div className={Styles.file_info_data}>
                                            <p className={Styles.file_info_data_text}>{(pageInfo.compType == 'to-compression') ? '変換後' : fileTypeJudgment(pageInfo.compType)}</p>
                                            <p className={Styles.file_info_data_size}>{fileInfo.newFileSize}</p>
                                        </div>
                                        <p className={Styles.file_info_data_ratio}>{fileInfo.compressionRatio}%</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                }

                {(isVisible !== 0) && <Setting fileId={isVisible} pageInfo={pageInfo} />}

                {draggingStart && <div className={Styles.drop_area} >ここにドラッグ＆ドロップ</div>}
            </section>

            <div className={Styles.sample}></div>
        </>
    );
}