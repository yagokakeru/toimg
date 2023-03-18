import { useEffect, useState } from 'react'

import Image from 'next/image'

import { byteUnitChange } from '@/functions/img_comp/fileSize'
import { fileTypeJudgment } from '@/functions/img_comp/fileType'
import { compressionRatio } from '@/functions/img_comp/compressionRatio'

import Styles from './main.module.scss'

export default function Main() {
    interface fileInfoList {
        originalFileUrl: string,
        originalFileName: string,
        originFileType: string,
        originFileSize: string,

        newFileUrl: string,
        newFileSize: string,
        newFileName: string,

        compressionRatio: string
    }
    const [ isDragging, setIsDragging ] = useState(false);
    const [ selectFiles, setSelectFiles ] = useState<FileList>();
    const [ fileInfoList, setFileInfoList ] = useState<fileInfoList[]>([]);


    function dragover(event: React.DragEvent<HTMLDivElement>): void {
        event.preventDefault();
        setIsDragging(true);
    }
    function dragleave(event: React.DragEvent<HTMLDivElement>): void {
        event.preventDefault();
        setIsDragging(false);
    }
    function fileSelect(event: React.DragEvent<HTMLDivElement> & React.ChangeEvent<HTMLInputElement>): boolean | void {
        event.preventDefault();
        switch(event.type) {
            case 'drop':
                setSelectFiles(event.dataTransfer.files);
                setIsDragging(false);
                break;
            case 'change':
                setSelectFiles(event.target.files!);
                break;
            default:
                console.log('ファイルアップロードミス');
                console.log(event.type);
                return false;
        }
    }

    useEffect(() => {
        if (selectFiles !== undefined) {
            aaa(selectFiles);
        }
    }, [selectFiles]);

    function aaa(selectFiles: any): any{
        let abc: any = [];
        for (const selectFile of selectFiles) {
            const regExtension = /(.*)(?:\.([^.]+$))/; // ファイル名と拡張子を分離するための正規表現
            const fileFullName = selectFile.name; // 拡張子付のファイル名
            const fileNameMatch = fileFullName.match(regExtension) //  拡張子抜きのファイル名を抽出
            let fileName: string;
            if (fileNameMatch) {
                fileName = fileNameMatch[1] // 拡張子抜きのファイル名
            } else {
                window.alert('ファイル名の取得に失敗しました🙏')
            }
            const blobUrl = window.URL.createObjectURL(selectFile) // Blob URLを取得

            // const image = new Image(); // img要素を生成
            const image = document.createElement('img'); // img要素を生成
            image.src = blobUrl // 画像のURLを指定

            image.onload = () => {
                // canvas要素の生成
                const newCanvas = document.createElement('canvas');
                newCanvas.width = image.naturalWidth;
                newCanvas.height = image.naturalHeight;
                const ctx2D = newCanvas.getContext('2d');
                if (ctx2D) {
                    ctx2D.drawImage(image, 0, 0);
                } else {
                    window.alert('二次元描画コンテキストを生成できませんでした🙏');
                }

                //Webp画像の操作
                function blobCallback(fileName: string): any {
                    // 返り値の型がわからないためanyに設定している
                    return function (blob: Blob) {
                        const originFileSize = byteUnitChange(selectFile.size);
                        const originFileType = fileTypeJudgment(selectFile.type);
                        const newFileSize = byteUnitChange(blob.size);
                        const fileSizeRate = compressionRatio(selectFile.size, blob.size);
                        const newFileUrl = window.URL.createObjectURL(blob);
                        const newFileName = fileName + '.webp';
    
                        // setFileInfoList([
                        //     {
                        //         originalFileUrl: blobUrl,
                        //         originalFileName: fileName,
                        //         originFileType: originFileType,
                        //         originFileSize: originFileSize,

                        //         newFileUrl: newFileUrl,
                        //         newFileSize: newFileSize,
                        //         newFileName: newFileName,

                        //         compressionRatio: fileSizeRate
                        //     },
                        //     ...fileInfoList
                        // ]);
                        // upFileCount()

                        abc.unshift(
                            {
                                originalFileUrl: blobUrl,
                                originalFileName: fileName,
                                originFileType: originFileType,
                                originFileSize: originFileSize,

                                newFileUrl: newFileUrl,
                                newFileSize: newFileSize,
                                newFileName: newFileName,

                                compressionRatio: fileSizeRate
                            }
                        )
                    }
                }
    
                newCanvas.toBlob(blobCallback(fileName), 'image/webp', 0.75)

            }
        }
        console.log(...abc);
        setTimeout(() => {
            setFileInfoList([
                ...abc,
                ...fileInfoList
            ]);
        }, 1000);
        // console.log(abc);
        // console.log(fileInfoList);
        // setFileInfoList([
        //     {
        //         compressionRatio: "-56",
        //         newFileName: "bird-g937aa0875_1920.webp",
        //         newFileSize: "152 KB",
        //         newFileUrl: "blob:http://localhost:3000/e060e310-ca1f-4b95-b3db-ac27cf01c202",
        //         originFileSize: "344 KB",
        //         originFileType: "JPEG",
        //         originalFileName: "bird-g937aa0875_1920",
        //         originalFileUrl: "blob:http://localhost:3000/3ba278d5-6b91-43b3-98"
        //     },
        //     ...fileInfoList
        // ]);
    }


    return (
        <>
            <section
                className={Styles.section}
                onDragOver={dragover}
                onDragLeave={dragleave}
                onDrop={fileSelect}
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
                            <input className={Styles.input} name="myFile[]" type="file" accept=".png, .jpg, .jpeg, .gif, .svg" multiple onChange={fileSelect}></input>
                        </label>
                    </div>
                }

                {(fileInfoList.length >= 1) && 
                    <div className={Styles.select_container}>
                        <div className={Styles.btn_wrap}>
                            <div className={Styles.btn}>
                                <Image className={Styles.btn_img} src="/delete_icon.svg" alt="すべて削除" width={1} height={1} priority />
                                <p className={Styles.btn_text}>すべて削除</p>
                            </div>
                            <label className={Styles.btn} >
                                <Image className={Styles.btn_img} src="/plus_icon.svg" alt="画像を追加" width={1} height={1} priority />
                                <p className={Styles.btn_text}>画像を追加</p>
                                <p className={Styles.btn_number}>12</p>
                                <input className={Styles.input} name="File[]" type="file" accept=".png, .jpg, .jpeg, .gif" multiple={true} />
                            </label>
                            <button className={Styles.btn} >
                                <Image className={Styles.btn_img} src="/download_white_icon.svg" alt="一括ダウンロード" width={1} height={1} priority />
                                <p className={Styles.btn_text}>一括ダウンロード</p>
                            </button>
                        </div>

                        <div className={Styles.file_wrap}>
                            {fileInfoList.map(fileInfo => (
                                <div className={Styles.file_inner} key={fileInfo.originalFileName}>
                                    <div className={Styles.file_btn_box}>
                                        <div className={Styles.file_btn}>
                                            <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                                        </div>
                                        <a className={Styles.file_btn} href={fileInfo.newFileUrl} download={fileInfo.newFileName}>
                                            <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                                        </a>
                                        <div className={Styles.file_btn}>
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

                                    <div className={Styles.setting_modal}>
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
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                }

                <p className={Styles.conversion_text}>これまでに<span>1234567</span>ファイル変換しました。</p>
                {isDragging && <div className={Styles.drop_area} >ここにドラッグ＆ドロップ</div>}
            </section>
        </>
    )
}