/**
 * 拡張子抜きのファイル名を返却
 */
export function extensionRemove(fileName: string) {
    const regExtension = /(.*)(?:\.([^.]+$))/; // ファイル名と拡張子を分離するための正規表現
    const fileNameMatch = fileName.match(regExtension) //  拡張子抜きのファイル名を抽出
    if ( fileNameMatch ) {
        return fileNameMatch[1]; // 拡張子抜きのファイル名
    } else {
        window.alert('ファイル名の取得に失敗しました🙏');
        return 'ファイル名の取得に失敗しました🙏';
    }
}
