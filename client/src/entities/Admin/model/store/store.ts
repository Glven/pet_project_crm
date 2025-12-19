import type {AdminType} from "@/entities/Admin";
import {create} from "zustand";
import {shallow} from "zustand/shallow";
import {createJSONStorage, persist} from "zustand/middleware";

interface Store {
    isAuth: boolean
    setIsAuth: (isAuth: boolean) => void
    admin: AdminType|null
    setAdmin: (admin: AdminType|null) => void
}

const store = create<Store>()(persist(set => ({
    isAuth: false,
    setIsAuth: isAuth => set({isAuth}),
    admin: null,
    setAdmin: admin => set({admin}),
}), {
    name: 'admin-store',
    storage: createJSONStorage(() => localStorage),
    partialize: (state) => ({
        isAuth: state.isAuth,
        admin: state.admin
    })
}))

type UseAdminStore = <T>(selector: (state: Store) => T) => T
// @ts-ignore
export const useAdminStore: UseAdminStore = selector => store(selector, shallow);