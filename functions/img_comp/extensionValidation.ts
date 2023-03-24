// Function
import { fileTypeJudgment } from '@/functions/img_comp/fileType'

/**
 * ファイル拡張子のバリデーション
 */
export function extensionValidation(files: FileList): File[] {
    const extensionValidationFiles: File[] = [];
    for (const file of files) {
        if (fileTypeJudgment(file.type) === '不明😭') {
            alert(`🚨アップロードエラー🚨\n\n${file.name}はWebPに変換できません。😇\n${file.type}はサポートされていないファイル拡張子です。😇`);
        } else {
            extensionValidationFiles.push(file);
        }
    }

    return extensionValidationFiles;
}