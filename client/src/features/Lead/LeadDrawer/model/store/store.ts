import {create} from "zustand";
import {shallow} from "zustand/shallow";

interface Store {
    isOpen: boolean
    handleClose: () => void
    handleOpen: () => void
}

const store = create<Store>(set => ({
    isOpen: false,
    handleClose: () => set({isOpen: false}),
    handleOpen: () => set({isOpen: true}),
}))

type UseLeadDrawerStore = <T>(selector: (state: Store) => T) => T
// @ts-ignore
export const useLeadDrawerStore: UseLeadDrawerStore = selector => store(selector, shallow);