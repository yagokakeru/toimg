// Dependencies
import JSZip from 'jszip';

/**
 * ZIPファイルで一括ダウンロード機能
 */
export async function zipDownload(fileInfoList: fileInfoList[], compType: string) {
    // JSZip に追加するために非同期リクエストを Promise で wrap
    const imagePromises = fileInfoList.map((fileInfo) =>
            new Promise((resolve) => {
                const newFileUrl = fileInfo.newFileUrl;
                const newFileName = fileInfo.newFileName;

                const xhr = new XMLHttpRequest();
                if (newFileUrl !== null) {
                    xhr.open('GET', newFileUrl, true);
                }
                xhr.responseType = 'blob';
                xhr.onload = function () {
                    // データとファイル名を返却
                    resolve({ data: this.response, fileName: newFileName });
                }
                // reject だと await Promise.all を抜けてしまう
                // => resolve でデータ無し
                xhr.onerror = () => resolve({ data: null });
                xhr.onabort = () => resolve({ data: null });
                xhr.ontimeout = () => resolve({ data: null });
                xhr.send();
            })
    );

    // すべての画像が取得できたら zip 生成
    const images = await Promise.all(imagePromises);
    generateImagesZip(images, fileInfoList.length, compType);
}

// zip ファイルで画像をダウンロード
function generateImagesZip(images: any, fileLength: number, compType: string) {
    // 型定義がわからずany
    const zip = new JSZip();

    // フォルダ下に画像を格納
    for (const image of images) {
        if (image.data && image.fileName) {
            zip.file(image.fileName, image.data);
        }
    }

    // zip を生成
    zip.generateAsync({ type: 'blob' }).then((blob) => {
        // ダウンロードリンクを 生成
        const dlLink = document.createElement('a');

        // blob から URL を生成
        const dataUrl = URL.createObjectURL(blob);
        dlLink.href = dataUrl;
        dlLink.download = (compType == 'to-compression') ? `${fileLength}件の圧縮画像.zip` : `${fileLength}件のWebP.zip`;

        // 設置/クリック/削除
        document.body.insertAdjacentElement('beforeend', dlLink);
        dlLink.click();
        dlLink.remove();

        // オブジェクト URL の開放
        setTimeout(function () {
            window.URL.revokeObjectURL(dataUrl);
        }, 1000);
    });
}