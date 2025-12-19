import {useEffect} from "react";
import type {IMenuKeys} from "@/features/Layout/Sidebar/SidebarMenu";
import {useSidebarMenuStore} from "@/features/Layout/Sidebar/SidebarMenu";

export const useSetMenuKey = (key: IMenuKeys) => {

    const setKey = useSidebarMenuStore(state => state.setActiveKey);

    useEffect(() => {
        setKey(key);
    }, [key]);

}