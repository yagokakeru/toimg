// React
import { Dispatch, SetStateAction } from 'react'


/**
 * ファイル変換関数
 * stateにファイル情報を追加する
 */
export function fileChange(modalContent: fileInfoList[], setFileInfoList: Dispatch<SetStateAction<fileInfoList[]>>, fileId: number): void{
    let changeFileInfoList: fileInfoList[] = [];

    const fileName = modalContent[0].originalFileName;
    const blobUrl = modalContent[0].originalFileUrl;
    const rotate = modalContent[0].rotate + 90;

    const image = document.createElement('img');
    image.src = blobUrl;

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
                const originFileSize = modalContent[0].originFileSize;
                const originFileType = modalContent[0].originFileType;
                const newFileSize = modalContent[0].newFileSize;
                const fileSizeRate = modalContent[0].compressionRatio;
                const newFileUrl = window.URL.createObjectURL(blob);
                const newFileName = fileName + '.webp';
                const barLeft = modalContent[0].barLeft;
                const fileClipPath = modalContent[0].fileClipPath;

                changeFileInfoList.unshift(
                    {
                        id: fileId,

                        originalFileUrl: blobUrl,
                        originalFileName: fileName,
                        originFileType: originFileType,
                        originFileSize: originFileSize,

                        newFileUrl: newFileUrl,
                        newFileSize: newFileSize,
                        newFileName: newFileName,

                        compressionRatio: fileSizeRate,
                        scale: modalContent[0].scale,
                        rotate: rotate,
                        bgSwitch: modalContent[0].bgSwitch,
                        width: widthPercent,
                        barLeft: barLeft,
                        fileClipPath: fileClipPath,
                    }
                );

                setFileInfoList((prevState) => prevState.map((obj) => (obj.id == fileId ? { ...changeFileInfoList[0] } : obj)));
            }
        }

        newCanvas.toBlob(blobCallback(fileName), 'image/webp', 0.75);
    }
}