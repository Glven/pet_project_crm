import type {FC} from "react";
import {Flex, Layout} from "antd";
import cls from "./Sidebar.module.sass";
import {useSidebarStore} from "@/entities/Layout/Sidebar";
import {ToggleSidebarButton} from "@/features/Layout/Sidebar/ToggleSidebarButton";
import {SidebarMenu} from "@/features/Layout/Sidebar/SidebarMenu";
import {SignOutButton} from "@/features/Auth/SignOut";

export const Sidebar:FC = () => {
    const {Sider} = Layout;

    const isSidebarOpen = useSidebarStore(state => state.isSidebarOpen);

    return (
        <Sider
            className={cls.sidebar}
            collapsible
            trigger={null}
            width={300}
            collapsedWidth={50}
            collapsed={!isSidebarOpen}
        >
            <Flex className={cls.sidebar__mainWrapper}>
                <ToggleSidebarButton/>
                <SidebarMenu/>
            </Flex>
            <SignOutButton/>
        </Sider>
    )
}