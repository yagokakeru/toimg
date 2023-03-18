/**
* ファイル圧縮率の算出
*/
export function compressionRatio(originFileSize: number, newFileSize: number) {
    const fileSizeRate = -1 * Math.round(((originFileSize - newFileSize) / originFileSize) * 100);

    if (Math.sign(fileSizeRate) == 1) {
        return `+${fileSizeRate.toString()}`;
    } else if (Math.sign(fileSizeRate) == -1) {
        return fileSizeRate.toString();
    } else {
        return `±${fileSizeRate.toString()}`;
    }
}