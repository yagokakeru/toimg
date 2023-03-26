import { atom, atomFamily } from 'recoil'

export const DraggingStart = atom<boolean>({
    key: 'DraggingStart',
    default: false,
});

export const SelectFiles = atom<File[]>({
    key: 'SelectFiles',
    default: [],
});

export const FileInfoList = atom<fileInfoList[]>({
    key: 'FileInfoList',
    default: [],
});

export const ModalVisibilityState = atomFamily({
    key: 'ModalVisibilityState',
    default: 0,
})