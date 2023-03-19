// React
import { Dispatch, SetStateAction } from "react";

/**
 * Type
 */
interface fileInfoList {
    id: number;

    originalFileUrl: string,
    originalFileName: string,
    originFileType: string,
    originFileSize: string,

    newFileUrl: string,
    newFileSize: string,
    newFileName: string,

    compressionRatio: string
}

/**
 * ファイルの削除処理
 */
export function fileDelete(id:number, fileInfoList: fileInfoList[], setFileInfoList: Dispatch<SetStateAction<fileInfoList[]>>) {
    setFileInfoList(fileInfoList.filter((fileInfo) => fileInfo.id !== id));
}

export function fileAllDelete(setFileInfoList: Dispatch<SetStateAction<fileInfoList[]>>) {
    setFileInfoList([]);
}