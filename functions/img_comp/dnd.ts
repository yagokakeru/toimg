// React
import { Dispatch, SetStateAction } from "react";

/**
 * ドラッグアンドドロップ処理
 */
export function dragover(setIsDragging: Dispatch<SetStateAction<boolean>>): any {
    return function(event: React.DragEvent<HTMLDivElement>) {
        event.preventDefault();
        setIsDragging(true);
    }
}
export function dragleave(setIsDragging: Dispatch<SetStateAction<boolean>>): any {
    return function(event: React.DragEvent<HTMLDivElement>) {
        event.preventDefault();
        setIsDragging(false);
    }
}
export function fileSelect(setSelectFiles: Dispatch<SetStateAction<FileList | undefined>>, setIsDragging: Dispatch<SetStateAction<boolean>>): any {
    return function(event: React.DragEvent<HTMLDivElement> & React.ChangeEvent<HTMLInputElement>) {
        event.preventDefault();
        switch(event.type) {
            case 'drop':
                setSelectFiles(event.dataTransfer.files);
                setIsDragging(false);
                break;
            case 'change':
                setSelectFiles(event.target.files!);
                break;
            default:
                console.log('ファイルアップロードミス');
                console.log(event.type);
                return false;
        }
    }
}