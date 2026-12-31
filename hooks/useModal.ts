// jotai
import { useAtom } from 'jotai'
import { ModalVisibilityState } from '@/store/globalState'


const useModal = () => useAtom(ModalVisibilityState)

export default useModal