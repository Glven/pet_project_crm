import {create} from "zustand";
import {shallow} from "zustand/shallow";

interface Store {
    clientId: string|null
    setClientId: (clientId: string|null) => void
}

const store = create<Store>(set => ({
    clientId: null,
    setClientId: clientId => set({clientId})
}))

type UseClientStore = <T>(selector: (state: Store) => T) => T
// @ts-ignore
export const useClientStore: UseClientStore = selector => store(selector, shallow);