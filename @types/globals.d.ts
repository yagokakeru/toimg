// ファイル情報を格納するState用
interface fileInfoList {
    id: number,
    selectFileSizebyte: number,
    selectFileMimeType: string,

    originalFileUrl: string,
    originalFileName: string,
    originFileType: string,
    originFileSize: string,

    newFileUrl: string,
    newFileSize: string,
    newFileName: string,

    compressionRatio: string,
    quality: number,
    scale: number,
    rotate: number,
    bgSwitch: string,
    width: number,
    barLeft: string,
    fileClipPath: string,
}

type ModalType = 'to_compression' | 'to_webp' | 'to_avif';