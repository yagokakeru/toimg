/* eslint-disable react-hooks/rules-of-hooks */
// React
import { Dispatch, SetStateAction } from 'react'

// Recoil
// import { useRecoilState, useSetRecoilState } from 'recoil'
// import { FileInfoList } from '@/recoil/globalState'

// Function
import { byteUnitChange } from '@/functions/img_comp/fileSize'
import { fileTypeJudgment } from '@/functions/img_comp/fileType'
import { compressionRatio } from '@/functions/img_comp/compressionRatio'
import { extensionRemove } from '@/functions/img_comp/extensionRemove'

/**
 * ファイル変換関数
 * stateにファイル情報を追加する
 */
export function changeFile(selectFiles: File[], fileInfoList: fileInfoList[], setFileInfoList: Dispatch<SetStateAction<fileInfoList[]>>): void{
    // const [ selectFiles ] = useRecoilState(SelectFiles);
    // const [ fileInfoList, setFileInfoList ] = useRecoilState(FileInfoList);

    let selectFileslength = selectFiles.length;
    let count = 1;
    let addFileInfoList: fileInfoList[] = [];

    for (const selectFile of selectFiles) {
        count++;
        const fileName = extensionRemove(selectFile.name);
        const blobUrl = window.URL.createObjectURL(selectFile); // Blob URLを取得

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
                    const originFileSize = byteUnitChange(selectFile.size);
                    const originFileType = fileTypeJudgment(selectFile.type);
                    const newFileSize = byteUnitChange(blob.size);
                    const fileSizeRate = compressionRatio(selectFile.size, blob.size);
                    const newFileUrl = window.URL.createObjectURL(blob);
                    const newFileName = fileName + '.webp';

                    // upFileCount()

                    addFileInfoList.unshift(
                        {
                            id: new Date().getTime(),

                            originalFileUrl: blobUrl,
                            originalFileName: fileName,
                            originFileType: originFileType,
                            originFileSize: originFileSize,

                            newFileUrl: newFileUrl,
                            newFileSize: newFileSize,
                            newFileName: newFileName,

                            compressionRatio: fileSizeRate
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

            newCanvas.toBlob(blobCallback(fileName), 'image/webp', 0.75);
        }
    }
}