/**
 * ファイル変換上限機能
 */
export function fileUpLimit(files: FileList, fileInfoList: fileInfoList[]): File[] {
    const fileUpLimitFiles: File[] = [];
    let count = fileInfoList.length;

    for (const file of files) {
        if (count >= 25) {
            alert(`🚨アップロードエラー🚨\n\n一度に変換できるのは25件までです。🙇‍♂️`);
            break;
        } else {
            fileUpLimitFiles.push(file);
            count++;
        }
    }

    return fileUpLimitFiles;
}