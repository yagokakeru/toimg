import { atom } from 'jotai';

export const DraggingStart = atom(false);

export const SelectFiles = atom<File[]>([]);

export const FileInfoList = atom<fileInfoList[]>([]);

export const ModalVisibilityState = atom(0);