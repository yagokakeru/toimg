/* eslint-disable react-hooks/rules-of-hooks */
// Recoil
import { useSetRecoilState } from 'recoil';
import { DraggingStart, SelectFiles } from '@/recoil/globalState';

// Function
import { fileUpLimit } from '@/functions/img_comp/conversionLimit'
import { extensionValidation } from '@/functions/img_comp/extensionValidation'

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
    return function(event: React.DragEvent<HTMLDivElement> & React.ChangeEvent<HTMLInputElement>) {
        event.preventDefault();
        let selectFiles: File[] = [];
        switch(event.type) {
            case 'drop':
                selectFiles = extensionValidation(event.dataTransfer.files);
                setSelectFiles(selectFiles);
                setDraggingStart(false);
                break;
            case 'change':
                selectFiles = extensionValidation(event.target.files!);
                setSelectFiles(selectFiles);
                break;
            default:
                console.log('ファイルアップロードミス');
                console.log(event.type);
                return false;
        }
    }
}