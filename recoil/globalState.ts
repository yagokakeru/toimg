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

// export const ModalStatus = atom<boolean>({
//     key: 'ModalStatus',
//     default: false,
// })


export type ModalType =
    | 'contact'
    | 'faq'
    | 'confirm'
export const ModalVisibilityState = atomFamily({
    key: 'ModalVisibilityState',
    default: false,
})