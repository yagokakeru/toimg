import { Dispatch, SetStateAction } from 'react'
import { SetterOrUpdater } from 'recoil'

/**
 * スケール処理
 */
export function scaleChange(eTargetVal: string, setFileInfoList: SetterOrUpdater<fileInfoList[]>, fileId: number) {
    // const scaleVal = scaleMinMax(Number(eTargetVal));
    const scaleVal = eTargetVal;
    setFileInfoList((prevState) => prevState.map((obj) => (obj.id == fileId ? { ...obj, scale: scaleVal } : obj)));
}

export function scaleBlur(eTargetVal: string, setFileInfoList: SetterOrUpdater<fileInfoList[]>, fileId: number) {
    const scaleVal = scaleMinMax(Number(eTargetVal));
    setFileInfoList((prevState) => prevState.map((obj) => (obj.id == fileId ? { ...obj, scale: String(scaleVal) } : obj)));
}

export function scaleUp(nowScale: string, setFileInfoList: SetterOrUpdater<fileInfoList[]>, fileId: number) {
    const scaleVal = scaleMinMax(Number(nowScale) + 5);
    setFileInfoList((prevState) => prevState.map((obj) => (obj.id == fileId ? { ...obj, scale: String(scaleVal) } : obj)));
}

export function scaleDown(nowScale: string, setFileInfoList: SetterOrUpdater<fileInfoList[]>, fileId: number) {
    const scaleVal = scaleMinMax(Number(nowScale) - 5);
    setFileInfoList((prevState) => prevState.map((obj) => (obj.id == fileId ? { ...obj, scale: String(scaleVal) } : obj)));
}

export function scaleMousewheel(eDeltaY: number, nowScale: string, setFileInfoList: SetterOrUpdater<fileInfoList[]>, fileId: number) {
    const scaleVal = Math.sign(eDeltaY) == 1 ? scaleMinMax(Number(nowScale) - 10) : scaleMinMax(Number(nowScale) + 10);
    setFileInfoList((prevState) => prevState.map((obj) => (obj.id == fileId ? { ...obj, scale: String(scaleVal) } : obj)));
}

export function scaleMinMax(scaleNum: number): number {
    if (scaleNum > 10000) {
        return 10000;
    } else if (scaleNum < 1) {
        return 1;
    } else {
        return scaleNum;
    }
}

export function scaleInputSwich(eScaleVisible: string | undefined, setIsScaleVisible: Dispatch<SetStateAction<boolean>>) {
    if (eScaleVisible == 'true') {
        setIsScaleVisible(true);
    } else {
        setIsScaleVisible(false);
    }
}