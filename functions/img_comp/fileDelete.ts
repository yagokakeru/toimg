// React
import { Dispatch, SetStateAction } from 'react';

/**
 * ファイルの削除処理
 */
export function fileDelete(id:number, fileInfoList: fileInfoList[], setFileInfoList: Dispatch<SetStateAction<fileInfoList[]>>) {
    setFileInfoList(fileInfoList.filter((fileInfo) => fileInfo.id !== id));
}

export function fileAllDelete(setFileInfoList: Dispatch<SetStateAction<fileInfoList[]>>) {
    setFileInfoList([]);
}