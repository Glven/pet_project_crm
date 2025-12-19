import {create} from "zustand";
import {shallow} from "zustand/shallow";


interface Store {
    isSidebarOpen: boolean
    setIsSidebarOpen: (isSidebarOpen: boolean) => void
}

const store = create<Store>(set => ({
    isSidebarOpen: true,
    setIsSidebarOpen: isSidebarOpen => set({isSidebarOpen})
}))

type UseSidebarStore = <T>(selector: (state: Store) => T) => T
// @ts-ignore
export const useSidebarStore: UseSidebarStore = selector => store(selector, shallow);