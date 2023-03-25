// Hook
import { useEffect } from 'react'
import useModal from '@/hooks/useModal'

// Recoil
import { useRecoilState } from 'recoil';
import { DraggingStart, SelectFiles, FileInfoList } from '@/recoil/globalState';

// Component
import Image from 'next/image'
import Setting from '@/components/page/to_compression/setting';

// Function
import { dragover, dragleave, fileSelect } from '@/functions/img_comp/dnd'
import { changeFile } from '@/functions/img_comp/changeFile'
import { fileDelete, fileAllDelete } from '@/functions/img_comp/fileDelete'
import { zipDownload } from '@/functions/img_comp/zipDownload'

// Style
import Styles from './main.module.scss'


export default function Main() {
    /**
     * Setting
     */
    const [ draggingStart ] = useRecoilState(DraggingStart);
    const [ selectFiles, setSelectFiles ] = useRecoilState(SelectFiles);
    const [ fileInfoList, setFileInfoList ] = useRecoilState(FileInfoList);
    const [ isVisible, setIsVisible ] = useModal('faq');

    /**
     * UseEffect
     */
    useEffect(() => {
        changeFile(selectFiles, fileInfoList, setFileInfoList);

        // 再レンダリング時にファイルが追加されないよう処理が終わったら空にしておく
        if(selectFiles.length !== 0){
            setSelectFiles([]);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectFiles]);



    function modalOpen() {
        console.log('open');
    }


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
                    <Image className={Styles.title_img} src="/comp_logo.svg" alt="画像を圧縮" width={1} height={1} priority />
                    <h1 className={Styles.title}>画像を圧縮</h1>
                </div>
                <p className={Styles.sub_title}>JPG/PNG/GIF/SVGに対応</p>

                {(fileInfoList.length < 1) &&
                    <div className={Styles.default_container}>
                        <p className={Styles.drag_text}>画像をドラッグ＆ドロップ</p>
                        <p className={Styles.drag_sub_text}>もしくは</p>
                        <label className={Styles.btn}>
                            画像を選択
                            <input className={Styles.input} name="myFile[]" type="file" accept=".png, .jpg, .jpeg, .gif, .svg" multiple onChange={fileSelect()} />
                        </label>
                    </div>
                }

                {(fileInfoList.length >= 1) && 
                    <div className={Styles.select_container}>
                        <div className={Styles.btn_wrap}>
                            <button className={Styles.btn} onClick={() => fileAllDelete(setFileInfoList)}>
                                <Image className={Styles.btn_img} src="/delete_icon.svg" alt="すべて削除" width={1} height={1} priority />
                                <p className={Styles.btn_text}>すべて削除</p>
                            </button>
                            <label className={Styles.btn}>
                                <Image className={Styles.btn_img} src="/plus_icon.svg" alt="画像を追加" width={1} height={1} priority />
                                <p className={Styles.btn_text}>画像を追加</p>
                                <p className={Styles.btn_number}>{fileInfoList.length}</p>
                                <input className={Styles.input} name="File[]" type="file" accept=".png, .jpg, .jpeg, .gif, .svg" multiple onChange={fileSelect()} />
                            </label>
                            <button className={Styles.btn} onClick={() => zipDownload(fileInfoList)}>
                                <Image className={Styles.btn_img} src="/download_white_icon.svg" alt="一括ダウンロード" width={1} height={1} priority />
                                <p className={Styles.btn_text}>一括ダウンロード</p>
                            </button>
                        </div>

                        <div className={Styles.file_wrap}>
                            {fileInfoList.map((fileInfo, index) => (
                                <div className={Styles.file_inner} key={index}>
                                    <div className={Styles.file_btn_box}>
                                        <div className={Styles.file_btn} onClick={() => setIsVisible(true)}>
                                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                                        </div>
                                        <a className={Styles.file_btn} href={fileInfo.newFileUrl} download={fileInfo.newFileName}>
                                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                                        </a>
                                        <div className={Styles.file_btn} onClick={() => fileDelete(fileInfo.id, fileInfoList, setFileInfoList)}>
                                            <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                                        </div>
                                    </div>
                                    <Image className={Styles.file_img} src={fileInfo.newFileUrl} alt="ファイル" width={16} height={11} priority />
                                    <div className={Styles.file_info_box}>
                                        <div className={Styles.file_info_data}>
                                            <p className={Styles.file_info_data_text}>{fileInfo.originFileType}</p>
                                            <p className={Styles.file_info_data_size}>{fileInfo.originFileSize}</p>
                                        </div>
                                        <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                                        <div className={Styles.file_info_data}>
                                            <p className={Styles.file_info_data_text}>WEBP</p>
                                            <p className={Styles.file_info_data_size}>{fileInfo.newFileSize}</p>
                                        </div>
                                        <p className={Styles.file_info_data_ratio}>{fileInfo.compressionRatio}%</p>
                                    </div>

                                    {/* <div className={Styles.setting_modal}>
                                        <Image className={Styles.img} src="/sample01.jpg" alt='画像' width={16} height={11} priority />
                                        <div className={Styles.bar}>
                                            <Image className={Styles.icon} src="/comp_bar_icon.svg" alt='<>' width={1} height={1} priority />
                                        </div>
                                        <div className={Styles.close}>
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
                                    </div> */}
                                </div>
                            ))}
                        </div>
                    </div>
                }

                {isVisible && <Setting />}

                <p className={Styles.conversion_text}>これまでに<span>1234567</span>ファイル変換しました。</p>
                {draggingStart && <div className={Styles.drop_area} >ここにドラッグ＆ドロップ</div>}
            </section>
        </>
    )
}