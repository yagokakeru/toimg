// Recoil
import { SetterOrUpdater } from 'recoil'

// Function
import { byteUnitChange } from '@/functions/img_comp/fileSize'
import { compressionRatio } from '@/functions/img_comp/compressionRatio'
import { fileTypeJudgment } from '@/functions/img_comp/fileType'

/**
 * クオリティ変更時のファイル変換関数
 * stateにファイル情報を追加する
 */
export function qualityUpdate(eTargetVal: string, modalContent: fileInfoList[],  setFileInfoList: SetterOrUpdater<fileInfoList[]>, fileId: number, compType: string){
    // const quality = qualityMinMax(Number(eTargetVal));
    const quality = eTargetVal;
    setFileInfoList((prevState) => prevState.map((obj) =>  (obj.id == fileId ? { ...obj, quality: quality } : obj)));

    let timeout;
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        qualityChange(qualityMinMax(Number(quality)), modalContent, setFileInfoList, fileId, compType)
    }, 500);
}

export function qualityBlur(eTargetVal: string, modalContent: fileInfoList[],  setFileInfoList: SetterOrUpdater<fileInfoList[]>, fileId: number, compType: string) {
    const quality = qualityMinMax(Number(eTargetVal));
    setFileInfoList((prevState) => prevState.map((obj) =>  (obj.id == fileId ? { ...obj, quality: String(quality) } : obj)));

    qualityChange(quality, modalContent, setFileInfoList, fileId, compType)
}

function qualityChange(quality: number, modalContent: fileInfoList[], setFileInfoList: SetterOrUpdater<fileInfoList[]>, fileId: number, compType: string) {
    const fileName = modalContent[0].originalFileName;
    const selectFileSizebyte = modalContent[0].selectFileSizebyte;
    const qualityArgument = quality / 100;
    const rotate = modalContent[0].rotate;
    const mimeType = (compType == 'to_compression') ? modalContent[0].selectFileMimeType : compType;

    const image = document.createElement('img');
    image.src = modalContent[0].originalFileUrl;

    image.onload = () => {
        // canvas要素の生成
        const newCanvas = document.createElement('canvas');
        newCanvas.width = rotate / 90 % 2 == 0 ? image.naturalWidth : image.naturalHeight;
        newCanvas.height = rotate / 90 % 2 == 0 ? image.naturalHeight : image.naturalWidth;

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

        //Webp画像の操作
        function blobCallback(fileName: string): any {
            // 返り値の型がわからないためanyに設定している
            return function (blob: Blob) {
                const newFileSize = byteUnitChange(blob.size);
                const fileSizeRate = compressionRatio(selectFileSizebyte, blob.size);
                const newFileUrl = window.URL.createObjectURL(blob);

                setFileInfoList((prevState) => prevState.map((obj) => 
                    (obj.id == fileId ? {
                        ...obj,
                        newFileSize: newFileSize,
                        newFileUrl: newFileUrl,
                        compressionRatio: fileSizeRate,
                    } : obj)
                ));
            }
        }

        newCanvas.toBlob(blobCallback(fileName), mimeType, qualityArgument);
    }
}

export function qualityMinMax(qualityNum: number): number {
    console.log(`qualityNum:${qualityNum}`);
    if (qualityNum > 100) {
        return 100;
    } else if (qualityNum < 1) {
        return 1;
    } else {
        return qualityNum;
    }
}