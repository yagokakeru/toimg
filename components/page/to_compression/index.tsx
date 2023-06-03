/* eslint-disable @next/next/no-img-element */
import { useState } from 'react'

// import Image from 'next/image'

import Default from './default'
import Setting from './setting'

import Styles from './index.module.scss'

export default function Index() {
    const [ isDragging, setIsDragging ] = useState(false);

    function dragover(event: React.DragEvent<HTMLDivElement>): void {
        event.preventDefault();
        setIsDragging(true);
    }
    function dragleave(event: React.DragEvent<HTMLDivElement>): void {
        event.preventDefault();
        setIsDragging(false);
    }
    function drop(event: React.DragEvent<HTMLDivElement>): void {
        event.preventDefault();
        if (event.dataTransfer != null) {
            const files = event.dataTransfer.files;
            console.log(files);
            // handleFileSelect(files);
        } else {
            window.alert('ファイルの形式が違います。😇')
        }

        setIsDragging(false);
    }

    // function handleFileSelect(this: HTMLInputElement, files?: FileList): void {
    // function handleFileSelect(files: FileList): void {
    //     let unificationFiles: File[];
    //     if (typeof files !== 'undefined') {
    //         // if (!files.length && this.files) {
    //         if (!files.length && this.files) {
    //             // input要素から選択したら
    //             // unificationFiles = fileUpLimit(extensionValidation(this.files))
    //             // fileConversionToWebp(unificationFiles)
    //         } else {
    //             // ドラッグ&ドロップで選択したら
    //             // unificationFiles = fileUpLimit(extensionValidation(files))
    //             // fileConversionToWebp(unificationFiles)
    //         }
    
    //         // convSelectWrapDOM.style.display = 'none'
    //         // convFilesWrapDOM.style.display = 'flex'
    //         // fileConversionToWebp(unificationFiles);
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
                onDrop={drop}
            >
                <div className={Styles.title_wrap}>
                    {/* <Image className={Styles.title_img} src="/comp_logo.svg" alt="画像を圧縮" width={1} height={1} priority /> */}
                    <img className={Styles.title_img} src="/comp_logo.svg" alt="画像を圧縮" width={1} height={1} />
                    <h1 className={Styles.title}>画像を圧縮</h1>
                </div>
                <p className={Styles.sub_title}>JPG/PNG/GIF/SVGに対応</p>
                <Default />
                {/* <Select /> */}

                <p className={Styles.conversion_text}>これまでに<span>1234567</span>ファイル変換しました。</p>
                {isDragging && <div className={Styles.drop_area} >ここにドラッグ＆ドロップ</div>}

                {/* <Setting /> */}
            </section>
        </>
    )
}