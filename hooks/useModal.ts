// Recoil
import { useRecoilState, SetterOrUpdater } from 'recoil'
import { ModalVisibilityState } from '@/recoil/globalState'

// Type
type Response = [
    number,
    SetterOrUpdater<number>
]

const useModal = (modalType: ModalType): Response => {
    const [isVisible, setIsVisible] = useRecoilState(
        ModalVisibilityState(modalType)
    )

    return [isVisible, setIsVisible]
}

export default useModal