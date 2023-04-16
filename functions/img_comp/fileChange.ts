// React
import { Dispatch, SetStateAction } from 'react'

// Function
import { byteUnitChange } from '@/functions/img_comp/fileSize'
import { compressionRatio } from '@/functions/img_comp/compressionRatio'

/**
 * ファイル変換関数
 * stateにファイル情報を追加する
 */
export function fileChange(modalContent: fileInfoList[], setFileInfoList: Dispatch<SetStateAction<fileInfoList[]>>, fileId: number): void{
    const fileName = modalContent[0].originalFileName;
    const selectFileSizebyte = modalContent[0].selectFileSizebyte;
    const rotate = modalContent[0].rotate + 90;

    const image = document.createElement('img');
    image.src = modalContent[0].originalFileUrl;

    image.onload = () => {
        // canvas要素の生成
        const newCanvas = document.createElement('canvas');
        newCanvas.width = rotate / 90 % 2 == 0 ? image.naturalWidth : image.naturalHeight;
        newCanvas.height = rotate / 90 % 2 == 0 ? image.naturalHeight : image.naturalWidth;
        let widthPercent: number;

        const ctx2D = newCanvas.getContext('2d');
        if ( ctx2D ) {
            ctx2D.save();
            ctx2D.translate(newCanvas.width / 2, newCanvas.height / 2);
            ctx2D.rotate(rotate * Math.PI / 180);
            ctx2D.drawImage(image, -(image.width / 2), -(image.height / 2));
            ctx2D.restore();
        } else {
            window.alert('二次元描画コンテキストを生成できませんでした🙏');
        }

        if ( rotate / 90 % 2 == 0 ) {
            widthPercent = 30;
        } else {
            const winW = innerWidth;
            const newFileW = winW * (modalContent[0].width / 100);
            const newFileH = newFileW * (newCanvas.height / newCanvas.width);
            widthPercent = newFileW * (newFileH / newFileW) / winW * 100;
        }

        //Webp画像の操作
        function blobCallback(fileName: string): any {
            // 返り値の型がわからないためanyに設定している
            return function (blob: Blob) {
                const newFileSize = byteUnitChange(blob.size);
                const fileSizeRate = compressionRatio(selectFileSizebyte, blob.size);
                const newFileUrl = window.URL.createObjectURL(blob);

                setFileInfoList((prevState) => prevState.map((obj) => (
                    obj.id == fileId ? {
                        ...obj,
                        newFileSize: newFileSize,
                        newFileUrl: newFileUrl,
                        compressionRatio: fileSizeRate,
                        rotate: rotate,
                        width: widthPercent
                    } : obj)
                ));
            }
        }

        newCanvas.toBlob(blobCallback(fileName), 'image/webp', 0.75);
    }
}