import {create} from "zustand";
import {shallow} from "zustand/shallow";
import type {IMenuKeys} from "@/features/Layout/Sidebar/SidebarMenu";

interface Store {
    activeKey: IMenuKeys
    setActiveKey: (activeKey: IMenuKeys) => void
}

const store = create<Store>(set => ({
    activeKey: 'main',
    setActiveKey: activeKey => set({activeKey})
}))

type UseSidebarMenuStore = <T>(selector: (state: Store) => T) => T
// @ts-ignore
export const useSidebarMenuStore: UseSidebarMenuStore = selector => store(selector, shallow);