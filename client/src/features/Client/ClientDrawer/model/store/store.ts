import {create} from "zustand";
import {shallow} from "zustand/shallow";

interface Store {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const store = create<Store>(set => ({
    isOpen: false,
    setIsOpen: isOpen => set({isOpen}),
}))

type UseClientDrawerStore = <T>(selector: (state: Store) => T) => T
// @ts-ignore
export const useClientDrawerStore: UseClientDrawerStore = selector => store(selector, shallow);