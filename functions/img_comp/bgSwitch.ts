// React
import type { Dispatch, SetStateAction } from 'react'

/**
 * 背景切り替え処理
 */
export function bgSwitch(bgSwitch: string, setFileInfoList: Dispatch<SetStateAction<fileInfoList[]>>, fileId: number) {
    const nowBg = bgSwitch == '--BLACK-RGB' ? '--WHITE-RGB' : '--BLACK-RGB';
    setFileInfoList((prevState) => prevState.map((obj) => (obj.id == fileId ? { ...obj, bgSwitch: nowBg } : obj)));
}