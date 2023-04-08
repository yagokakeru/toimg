// ファイル情報を格納するState用
interface fileInfoList {
    id: number;

    originalFileUrl: string,
    originalFileName: string,
    originFileType: string,
    originFileSize: string,

    newFileUrl: string,
    newFileSize: string,
    newFileName: string,

    compressionRatio: string,
    scale: number,
    rotate: number,
    bgSwitch: string,
    width: number,
}

type ModalType = 'to_compression' | 'to_webp' | 'to_avif';