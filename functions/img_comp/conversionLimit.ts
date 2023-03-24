/* eslint-disable react-hooks/rules-of-hooks */
// Recoil
import { useRecoilState } from 'recoil';
import { FileInfoList } from '@/recoil/globalState';

/**
 * ファイル変換上限機能
 */
export function fileUpLimit(files: File[]): File[] {
    const [ fileInfoList ] = useRecoilState(FileInfoList);
    
    const fileUpLimitFiles: File[] = [];
    // const prevContentDOMs = document.querySelectorAll('.prev_content');
    // let prevContentCnt = prevContentDOMs.length;
    let count = fileInfoList.length;

    for (const file of files) {
        // if (prevContentCnt >= 25) {
        if (count >= 25) {
            alert(`🚨アップロードエラー🚨\n\n一度に変換できるのは25件までです。🙇‍♂️`);
            break;
        } else {
            fileUpLimitFiles.push(file);
            // prevContentCnt++;
            count++;
        }
    }

    return fileUpLimitFiles;
}