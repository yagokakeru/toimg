import { useEffect, useState } from 'react'

import Image from 'next/image'

// import Default from './default'
// import Select from './select'
// import Setting from './setting'

import Styles from './main.module.scss'

export default function Main() {
    const [ isDragging, setIsDragging ] = useState(false);
    const [ selectFiles, setSelectFiles ] = useState<FileList>();
    const [ fileCount, setFileCount ] = useState<number>(0);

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
        {isDragging && <div className={Styles.drop_area} >ここにドラッグ＆ドロップ</div>}
        // let selectFiles: FileList | never[] = [];
        switch(event.type) {
            case 'drop':
                // selectFiles = event.dataTransfer.files;
                // setSelectFiles([...selectFiles, ...event.dataTransfer.files]);
                setSelectFiles(event.dataTransfer.files);
                setIsDragging(false);
                break;
            case 'change':
                // selectFiles = event.target.files!;
                // setSelectFiles([...selectFiles, ...event.target.files!]);
                setSelectFiles(event.target.files!);
                break;
            default:
                console.log('ファイルアップロードミス');
                console.log(event.type);
                return false;
        }

        // handleFileSelect(files);

        // if (event.dataTransfer != null) {
            // const files = event.dataTransfer;
            // console.log(files);
            // handleFileSelect(files);
        // } else {
        //     window.alert('ファイルの形式が違います。😇')
        // }
    }

    useEffect(() => {
        if (selectFiles !== undefined) {
            setFileCount(fileCount + selectFiles.length);
        }
    }, [selectFiles])

    useEffect(() => {
        if (selectFiles !== undefined) {
            aaa(selectFiles);
        }
    }, [fileCount])

    function aaa(files: any): any{
        const fileWrapDOM = document.querySelector('#file_wrap') as HTMLElement;
        
        for (const file of files) {
            const regExtension = /(.*)(?:\.([^.]+$))/ // ファイル名と拡張子を分離するための正規表現
            const fileFullName = file.name // 拡張子付のファイル名
            const fileNameMatch = fileFullName.match(regExtension) //  拡張子抜きのファイル名を抽出
            let fileName: string;
            if (fileNameMatch) {
                fileName = fileNameMatch[1] // 拡張子抜きのファイル名
            } else {
                window.alert('ファイル名の取得に失敗しました🙏')
            }
            const blobUrl = window.URL.createObjectURL(file) // Blob URLを取得

            // const image = new Image(); // img要素を生成
            const image = document.createElement('img'); // img要素を生成
            image.src = blobUrl // 画像のURLを指定

            image.onload = () => {
                // canvas要素の生成
                const imgWidth = image.naturalWidth;
                const imgHeight = image.naturalHeight;
                const newCanvas = document.createElement('canvas'); // canvas要素を生成
                newCanvas.width = imgWidth;
                newCanvas.height = imgHeight;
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
                        // const originFileSize = UnitChangeForByte(unificationFile.size)
                        // const originFileType = fileTypeJudgment(unificationFile.type)
                        // const newFileSize = UnitChangeForByte(blob.size)
                        // const fileSizeRate =
                        //     -1 * Math.round(((unificationFile.size - blob.size) / unificationFile.size) * 100)
                        // let fileSizeRatePuramai: string
                        const newImgUrl = window.URL.createObjectURL(blob)
                        const newImgFileName = fileName + '.webp'
    
                        // 圧縮ファイルサイズの±判定
                        // if (Math.sign(fileSizeRate) == 1) {
                        //     fileSizeRatePuramai = '+' + fileSizeRate.toString()
                        // } else if (Math.sign(fileSizeRate) == -1) {
                        //     fileSizeRatePuramai = fileSizeRate.toString()
                        // } else {
                        //     fileSizeRatePuramai = '±' + fileSizeRate.toString()
                        // }
    
                        const previewImgSauce = `<div className={Styles.file_inner}>
                            <div className={Styles.file_btn_box}>
                                <div className={Styles.file_btn}>
                                    <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                                </div>
                                <div className={Styles.file_btn}>
                                    <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                                </div>
                                <div className={Styles.file_btn}>
                                    <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                                </div>
                            </div>
                            <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                            <div className={Styles.file_info_box}>
                                <div className={Styles.file_info_data}>
                                    <p className={Styles.file_info_data_text}>変換前</p>
                                    <p className={Styles.file_info_data_size}>80KB</p>
                                </div>
                                <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                                <div className={Styles.file_info_data}>
                                    <p className={Styles.file_info_data_text}>変換後</p>
                                    <p className={Styles.file_info_data_size}>5KB</p>
                                </div>
                                <p className={Styles.file_info_data_ratio}>-95%</p>
                            </div>
                        </div>`;

                        fileWrapDOM.insertAdjacentHTML('afterbegin', previewImgSauce);
    
                        // upFileCount()
                    }
                }
    
                newCanvas.toBlob(blobCallback(fileName), 'image/webp', 0.75)
         
            }

            // const image = new Image() // img要素を生成
            // image.src = blobUrl // 画像のURLを指定
            // image.onload = () => {
            //     // canvas要素の生成
            //     const imgWidth = image.naturalWidth
            //     const imgHeight = image.naturalHeight
            //     const newCanvas = document.createElement('canvas') // canvas要素を生成
            //     newCanvas.width = imgWidth
            //     newCanvas.height = imgHeight
            //     const ctx2D = newCanvas.getContext('2d')
            //     if (ctx2D) {
            //         ctx2D.drawImage(image, 0, 0)
            //     } else {
            //         window.alert('二次元描画コンテキストを生成できませんでした🙏')
            //     }

            //     fileWrapRef.insertAdjacentHTML('afterbegin', previewImgSauce);
            // }
        }
    }

    // function changeFileToWebp(unificationFiles: File[]): void {
    //     for (const unificationFile of unificationFiles) {
    //         const regExtension = /(.*)(?:\.([^.]+$))/ // ファイル名と拡張子を分離するための正規表現
    //         const fileFullName = unificationFile.name // 拡張子付のファイル名
    //         const fileNameMatch = fileFullName.match(regExtension) //  拡張子抜きのファイル名を抽出
    //         let fileName: string
    //         if (fileNameMatch) {
    //             fileName = fileNameMatch[1] // 拡張子抜きのファイル名
    //         } else {
    //             window.alert('ファイル名を取得に失敗しました🙏')
    //         }
    //         const blobUrl = window.URL.createObjectURL(unificationFile) // Blob URLを取得
    //         const image = new Image() // img要素を生成
    //         image.src = blobUrl // 画像のURLを指定
    
    //         image.onload = () => {
    //             // canvas要素の生成
    //             const imgWidth = image.naturalWidth
    //             const imgHeight = image.naturalHeight
    //             const newCanvas = document.createElement('canvas') // canvas要素を生成
    //             newCanvas.width = imgWidth
    //             newCanvas.height = imgHeight
    //             const ctx2D = newCanvas.getContext('2d')
    //             if (ctx2D) {
    //                 ctx2D.drawImage(image, 0, 0)
    //             } else {
    //                 window.alert('二次元描画コンテキストを生成できませんでした🙏')
    //             }
    
    //             //Webp画像の操作
    //             function blobCallback(fileName: string): any {
    //                 // 返り値の型がわからないためanyに設定している
    //                 return function (blob: Blob) {
    //                     const originFileSize = UnitChangeForByte(unificationFile.size)
    //                     const originFileType = fileTypeJudgment(unificationFile.type)
    //                     const newFileSize = UnitChangeForByte(blob.size)
    //                     const fileSizeRate =
    //                         -1 * Math.round(((unificationFile.size - blob.size) / unificationFile.size) * 100)
    //                     let fileSizeRatePuramai: string
    //                     const newImgUrl = window.URL.createObjectURL(blob)
    //                     const newImgFileName = fileName + '.webp'
    
    //                     // 圧縮ファイルサイズの±判定
    //                     if (Math.sign(fileSizeRate) == 1) {
    //                         fileSizeRatePuramai = '+' + fileSizeRate.toString()
    //                     } else if (Math.sign(fileSizeRate) == -1) {
    //                         fileSizeRatePuramai = fileSizeRate.toString()
    //                     } else {
    //                         fileSizeRatePuramai = '±' + fileSizeRate.toString()
    //                     }
    
    //                     const previewImgSauce =
    //                         '<div class="prev_content">' +
    //                         '<div class="prev_file">' +
    //                         '<img class="prev_img" src="' +
    //                         newImgUrl +
    //                         '" data-file-name="' +
    //                         newImgFileName +
    //                         '">' +
    //                         '</div>' +
    //                         '<div class="prev_info">' +
    //                         '<div class="prev_info_size">' +
    //                         '<div class="prev_info_before">' +
    //                         '<div class="prev_before_format">' +
    //                         originFileType +
    //                         '</div>' +
    //                         '<div class="prev_before_size">' +
    //                         originFileSize +
    //                         '</div>' +
    //                         '</div>' +
    //                         '<div class="prev_info_arrow">→</div>' +
    //                         '<div class="prev_info_after">' +
    //                         '<div class="prev_after_format">WEBP</div>' +
    //                         '<div class="prev_after_size">' +
    //                         newFileSize +
    //                         '</div>' +
    //                         '</div>' +
    //                         '<div class="prev_info_rate">' +
    //                         fileSizeRatePuramai +
    //                         '%</div>' +
    //                         '</div>' +
    //                         '</div>' +
    //                         '<a class="prev_file_dl" href="' +
    //                         newImgUrl +
    //                         '" download="' +
    //                         newImgFileName +
    //                         '">個別でダウンロード</a>' +
    //                         '<button class="prev_file_comp_btn">画像を比較</button>' +
    //                         '<button class="prev_file_delete_btn">×</button>' +
    //                         '<div class="comp_wrap">' +
    //                         '<div class="comp_before">' +
    //                         '<img class="comp_before_img" src="' +
    //                         blobUrl +
    //                         '">' +
    //                         '</div>' +
    //                         '<div class="comp_after">' +
    //                         '<img class="comp_after_img" src="' +
    //                         newImgUrl +
    //                         '">' +
    //                         '</div>' +
    //                         '<div class="comp_bar">' +
    //                         '<img class="comp_icon" src="../images/compare_icon.svg" alt="〈 〉" width="1" height="1">' +
    //                         '</div>' +
    //                         '<button class="comp_close_btn">✕</button>' +
    //                         '<div class="comp_before_format">' +
    //                         originFileType +
    //                         '</div>' +
    //                         '<div class="comp_after_format">WEBP</div>' +
    //                         '</div>' +
    //                         '</div>'
    
    //                     filesPrevDOM.insertAdjacentHTML('afterbegin', previewImgSauce)
    
    //                     upFileCount()
    //                 }
    //             }
    
    //             newCanvas.toBlob(blobCallback(fileName), 'image/webp', 0.75)
    //         }
    //     }
    // }

    // function inputSelect(event: React.ChangeEvent<HTMLInputElement>) {
    //     const files = event.target.files;
    // }

    // function handleFileSelect(this: HTMLInputElement, files?: FileList): void {
    // function handleFileSelect(files: FileList): void {
    //     let unificationFiles: File[];
    //     if (typeof files !== 'undefined') {
    //         // if (!files.length && this.files) {
    //         if (!files.length) {
    //             // input要素から選択したら
    //             // unificationFiles = fileUpLimit(extensionValidation(this.files))
    //             // changeFileToWebp(unificationFiles)
    //         } else {
    //             // ドラッグ&ドロップで選択したら
    //             // unificationFiles = fileUpLimit(extensionValidation(files))
    //             // changeFileToWebp(unificationFiles)
    //         }

    //         // convSelectWrapDOM.style.display = 'none'
    //         // convFilesWrapDOM.style.display = 'flex'
    //         // changeFileToWebp(unificationFiles);
    //     } else {
    //         window.alert('ファイルを選択してください🙏')
    //     }
    // }

    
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

                {(fileCount < 1) &&
                    <div className={Styles.default_container}>
                        <p className={Styles.drag_text}>画像をドラッグ＆ドロップ</p>
                        <p className={Styles.drag_sub_text}>もしくは</p>
                        <label className={Styles.btn}>
                            画像を選択
                            <input className={Styles.input} name="myFile[]" type="file" accept=".png, .jpg, .jpeg, .gif, .svg" multiple onChange={fileSelect}></input>
                        </label>
                    </div>
                }

                {(fileCount >= 1) && 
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

                        <div className={Styles.file_wrap} id="file_wrap">
                            {/* <div className={Styles.file_inner}>
                                <div className={Styles.file_btn_box}>
                                    <div className={Styles.file_btn}>
                                        <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                                    </div>
                                    <div className={Styles.file_btn}>
                                        <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                                    </div>
                                    <div className={Styles.file_btn}>
                                        <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                                    </div>
                                </div>
                                <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                                <div className={Styles.file_info_box}>
                                    <div className={Styles.file_info_data}>
                                        <p className={Styles.file_info_data_text}>変換前</p>
                                        <p className={Styles.file_info_data_size}>80KB</p>
                                    </div>
                                    <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                                    <div className={Styles.file_info_data}>
                                        <p className={Styles.file_info_data_text}>変換後</p>
                                        <p className={Styles.file_info_data_size}>5KB</p>
                                    </div>
                                    <p className={Styles.file_info_data_ratio}>-95%</p>
                                </div>
                            </div>
                            <div className={Styles.file_inner}>
                                <div className={Styles.file_btn_box}>
                                    <div className={Styles.file_btn}>
                                        <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                                    </div>
                                    <div className={Styles.file_btn}>
                                        <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                                    </div>
                                    <div className={Styles.file_btn}>
                                        <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                                    </div>
                                </div>
                                <Image className={Styles.file_img} src="/sample02.jpg" alt="ファイル" width={16} height={11} priority />
                                <div className={Styles.file_info_box}>
                                    <div className={Styles.file_info_data}>
                                        <p className={Styles.file_info_data_text}>変換前</p>
                                        <p className={Styles.file_info_data_size}>80KB</p>
                                    </div>
                                    <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                                    <div className={Styles.file_info_data}>
                                        <p className={Styles.file_info_data_text}>変換後</p>
                                        <p className={Styles.file_info_data_size}>5KB</p>
                                    </div>
                                    <p className={Styles.file_info_data_ratio}>-95%</p>
                                </div>
                            </div>
                            <div className={Styles.file_inner}>
                                <div className={Styles.file_btn_box}>
                                    <div className={Styles.file_btn}>
                                        <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                                    </div>
                                    <div className={Styles.file_btn}>
                                        <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                                    </div>
                                    <div className={Styles.file_btn}>
                                        <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                                    </div>
                                </div>
                                <Image className={Styles.file_img} src="/sample03.jpg" alt="ファイル" width={16} height={11} priority />
                                <div className={Styles.file_info_box}>
                                    <div className={Styles.file_info_data}>
                                        <p className={Styles.file_info_data_text}>変換前</p>
                                        <p className={Styles.file_info_data_size}>80KB</p>
                                    </div>
                                    <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                                    <div className={Styles.file_info_data}>
                                        <p className={Styles.file_info_data_text}>変換後</p>
                                        <p className={Styles.file_info_data_size}>5KB</p>
                                    </div>
                                    <p className={Styles.file_info_data_ratio}>-95%</p>
                                </div>
                            </div>
                            <div className={Styles.file_inner}>
                                <div className={Styles.file_btn_box}>
                                    <div className={Styles.file_btn}>
                                        <Image className={Styles.file_btn_img} src="/setting_icon.svg" alt="詳細設定" width={1} height={1} priority />
                                    </div>
                                    <div className={Styles.file_btn}>
                                        <Image className={Styles.file_btn_img} src="/download_gray_icon.svg" alt="個別ダウンロード" width={1} height={1} priority />
                                    </div>
                                    <div className={Styles.file_btn}>
                                        <Image className={Styles.file_btn_img} src="/delete_icon.svg" alt="削除" width={1} height={1} priority />
                                    </div>
                                </div>
                                <Image className={Styles.file_img} src="/sample01.jpg" alt="ファイル" width={16} height={11} priority />
                                <div className={Styles.file_info_box}>
                                    <div className={Styles.file_info_data}>
                                        <p className={Styles.file_info_data_text}>変換前</p>
                                        <p className={Styles.file_info_data_size}>80KB</p>
                                    </div>
                                    <Image className={Styles.file_info_data_arrow} src="/right_arrow_gray_icon.svg" alt="☛" width={5} height={4} priority />
                                    <div className={Styles.file_info_data}>
                                        <p className={Styles.file_info_data_text}>変換後</p>
                                        <p className={Styles.file_info_data_size}>5KB</p>
                                    </div>
                                    <p className={Styles.file_info_data_ratio}>-95%</p>
                                </div>
                            </div> */}
                        </div>
                    </div>
                }

                <div className={Styles.setting_container}>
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
                {/* <Default /> */}
                {/* <Select /> */}

                <p className={Styles.conversion_text}>これまでに<span>1234567</span>ファイル変換しました。</p>
                {isDragging && <div className={Styles.drop_area} >ここにドラッグ＆ドロップ</div>}

                {/* <Setting /> */}
            </section>
        </>
    )
}