/* eslint-disable react-hooks/rules-of-hooks */

// jotai
import { useAtom, useSetAtom } from 'jotai';
import { DraggingStart, SelectFiles, FileInfoList } from '@/store/globalState';

// Function
import { extensionValidation } from '@/functions/img_comp/extensionValidation'
import { fileUpLimit } from '@/functions/img_comp/conversionLimit'

/**
 * ドラッグアンドドロップ処理
 */
export function dragover(): any {
    const setDraggingStart = useSetAtom(DraggingStart);
    return function(event: React.DragEvent<HTMLDivElement>) {
        event.preventDefault();
        setDraggingStart(true);
    }
}
export function dragleave(): any {
    const setDraggingStart = useSetAtom(DraggingStart);
    return function(event: React.DragEvent<HTMLDivElement>) {
        event.preventDefault();
        setDraggingStart(false);
    }
}
export function fileSelect(): any {
    const setDraggingStart = useSetAtom(DraggingStart);
    const setSelectFiles = useSetAtom(SelectFiles);
    const [ fileInfoList ] = useAtom(FileInfoList);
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