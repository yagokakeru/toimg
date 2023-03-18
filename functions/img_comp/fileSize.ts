/**
* ファイルサイズを適切な単位に変換
*/
export function byteUnitChange(size: number) {
    const { target, unit } = getTarget(size);
    const newSize = target !== null ? Math.floor((size / target) * Math.pow(10, 2)) / Math.pow(10, 2) : size;
    const fileSize = Math.round(newSize);

    return `${fileSize} ${unit}`;
}

/**
* 入力されたファイルサイズを元に計算につかうバイト数と単位を返却
*/
function getTarget(size: number) {
    const kb = 1024;
    const mb = Math.pow(kb, 2);
    const gb = Math.pow(kb, 3);
    const tb = Math.pow(kb, 4);

    const returnData = (target: number | null, unit: string) => ({ target, unit });

    if (size >= tb) return returnData(tb, 'TB');
    if (size >= gb) return returnData(gb, 'GB');
    if (size >= mb) return returnData(mb, 'MB');
    if (size >= kb) return returnData(kb, 'KB');
    return returnData(null, 'byte');
}