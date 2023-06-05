/* eslint-disable react-hooks/rules-of-hooks */

// Recoil
import { useRecoilState, useSetRecoilState } from 'recoil';
import { DraggingStart, SelectFiles, FileInfoList } from '@/recoil/globalState';

// Function
import { extensionValidation } from '@/functions/img_comp/extensionValidation'
import { fileUpLimit } from '@/functions/img_comp/conversionLimit'

/**
 * ドラッグアンドドロップ処理
 */
export function dragover(): any {
    const setDraggingStart = useSetRecoilState(DraggingStart);
    return function(event: React.DragEvent<HTMLDivElement>) {
        event.preventDefault();
        setDraggingStart(true);
    }
}
export function dragleave(): any {
    const setDraggingStart = useSetRecoilState(DraggingStart);
    return function(event: React.DragEvent<HTMLDivElement>) {
        event.preventDefault();
        setDraggingStart(false);
    }
}
export function fileSelect(): any {
    const setDraggingStart = useSetRecoilState(DraggingStart);
    const setSelectFiles = useSetRecoilState(SelectFiles);
    const [ fileInfoList ] = useRecoilState(FileInfoList);
    return function(event: React.DragEvent<HTMLDivElement> & React.ChangeEvent<HTMLInputElement>) {
        event.preventDefault();
        let selectFiles: File[] = [];
        switch(event.type) {
            case 'drop':
                selectFiles = extensionValidation(fileUpLimit(event.dataTransfer.files, fileInfoList));
                setSelectFiles(selectFiles);
                setDraggingStart(false);
                break;
            case 'change':
                selectFiles = extensionValidation(fileUpLimit(event.target.files!, fileInfoList));
                setSelectFiles(selectFiles);
                break;
            default:
                console.log('ファイルアップロードミス');
                console.log(event.type);
                return false;
        }
    }
}