import {create, useStore} from "zustand";
import {shallow} from "zustand/shallow";

interface Store {
    isEdit: boolean
    setIsEdit: (isEdit: boolean) => void
}

const store = create<Store>(set => ({
    isEdit: false,
    setIsEdit: (isEdit: boolean) => set({isEdit}),
}))

type UseEditStore = <T>(selector: (state: Store) => T) => T
// @ts-ignore
export const useEditStore: UseEditStore = selector => store(selector, shallow)