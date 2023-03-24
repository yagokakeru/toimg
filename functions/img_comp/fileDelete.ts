// React
import { Dispatch, SetStateAction } from 'react';

// Recoil
import { useRecoilState, useSetRecoilState } from 'recoil'
import { FileInfoList } from '@/recoil/globalState'

// Recoil
// import { useRecoilState } from 'recoil';
// import { DraggingStart, SelectFiles } from '@/recoil/globalState';

/**
 * ファイルの削除処理
 */
export function fileDelete(id:number, fileInfoList: fileInfoList[]) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const setFileInfoList = useSetRecoilState(FileInfoList);
    // console.log(draggingStart);
    setFileInfoList(fileInfoList.filter((fileInfo) => fileInfo.id !== id));
}

export function fileAllDelete(setFileInfoList: Dispatch<SetStateAction<fileInfoList[]>>) {
    setFileInfoList([]);
}