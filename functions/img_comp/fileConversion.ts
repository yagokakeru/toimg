// React
import { Dispatch, SetStateAction } from 'react'

// Function
import { byteUnitChange } from '@/functions/img_comp/fileSize'
import { fileTypeJudgment } from '@/functions/img_comp/fileType'
import { compressionRatio } from '@/functions/img_comp/compressionRatio'
import { extensionRemove } from '@/functions/img_comp/extensionRemove'

/**
 * ファイル変換関数
 * stateにファイル情報を追加する
 */
export function fileConversion(selectFiles: File[], fileInfoList: fileInfoList[], setFileInfoList: Dispatch<SetStateAction<fileInfoList[]>>, compType: string, firstQuality: number): void{
    let selectFileslength = selectFiles.length;
    let count = 1;
    let addFileInfoList: fileInfoList[] = [];

    for (const selectFile of selectFiles) {
        count++;
        const fileName = extensionRemove(selectFile.name);
        const blobUrl = window.URL.createObjectURL(selectFile); // Blob URLを取得
        const mimeType = (compType == 'to_compression') ? selectFile.type : compType;
        const extension = (compType == 'to_compression') ? fileTypeJudgment(selectFile.type).toLowerCase() : fileTypeJudgment(compType).toLowerCase();
        const quality = firstQuality * 100;

        const image = document.createElement('img');
        image.src = blobUrl; // 画像のURLを指定

        image.onload = () => {
            // canvas要素の生成
            const newCanvas = document.createElement('canvas');
            newCanvas.width = image.naturalWidth;
            newCanvas.height = image.naturalHeight;

            const ctx2D = newCanvas.getContext('2d');
            if ( ctx2D ) {
                ctx2D.drawImage(image, 0, 0);
            } else {
                window.alert('二次元描画コンテキストを生成できませんでした🙏');
            }

            //Webp画像の操作
            function blobCallback(fileName: string): any {
                // 返り値の型がわからないためanyに設定している
                return function (blob: Blob) {
                    const selectFileSizebyte = selectFile.size;
                    const selectFileMimeType = selectFile.type;
                    const originFileSize = byteUnitChange(selectFileSizebyte);
                    const originFileType = fileTypeJudgment(selectFileMimeType);
                    const newFileSize = byteUnitChange(blob.size);
                    const fileSizeRate = compressionRatio(selectFileSizebyte, blob.size);
                    const newFileUrl = window.URL.createObjectURL(blob);
                    const newFileName = `${fileName}.${extension}`;

                    addFileInfoList.unshift(
                        {
                            id: new Date().getTime(),
                            selectFileSizebyte: selectFileSizebyte,
                            selectFileMimeType: selectFileMimeType,

                            originalFileUrl: blobUrl,
                            originalFileName: fileName,
                            originFileType: originFileType,
                            originFileSize: originFileSize,

                            newFileUrl: newFileUrl,
                            newFileSize: newFileSize,
                            newFileName: newFileName,

                            compressionRatio: fileSizeRate,
                            quality: String(quality),
                            scale: '100',
                            rotate: 0,
                            bgSwitch: '--BLACK-RGB',
                            width: 30,
                            barLeft: '50%',
                            fileClipPath: '50%',
                        }
                    );

                    if(count >= selectFileslength){
                        setFileInfoList([
                            ...addFileInfoList,
                            ...fileInfoList
                        ]);
                    }
                }
            }
            newCanvas.toBlob(blobCallback(fileName), mimeType, firstQuality);
        }
    }
}