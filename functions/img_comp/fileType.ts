/**
 * ファイルタイプの判定
 */
export function fileTypeJudgment(type: string): string {
    switch (type) {
        case 'image/jpeg':
            return 'JPEG';
            break;
        case 'image/png':
            return 'PNG';
            break;
        case 'image/webp':
            return 'WEBP';
            break;
        case 'image/avif':
            return 'AVIF';
            break;
        case 'image/gif':
            return 'GIF';
            break;
        case 'image/svg+xml':
            return 'SVG';
            break;
        default:
            return '不明😭'
    }
}