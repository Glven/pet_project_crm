import type {FC} from "react";
import {clsx} from "clsx";
import {Button, Flex, Tooltip} from "antd";
import {MenuFoldOutlined, MenuUnfoldOutlined} from "@ant-design/icons";
import cls from "./ToggleSidebarButton.module.sass";
import {useSidebarStore} from "@/entities/Layout/Sidebar";

export const ToggleSidebarButton:FC = () => {

    const {isSidebarOpen, setIsSidebarOpen} = useSidebarStore(state => state);

    return (
        <Flex
            className={clsx(
                cls.btnWrapper,
                isSidebarOpen && cls.btnWrapper__Active
            )}
        >
            <Tooltip
                title={`${isSidebarOpen ? 'Скрыть' : 'Показать'} сайдбар`}
                placement={isSidebarOpen ? "bottomLeft" : "right"}
            >
                <Button
                    className={cls.btn}
                    type={"text"}
                    icon={isSidebarOpen ? <MenuFoldOutlined/> : <MenuUnfoldOutlined/>}
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                />
            </Tooltip>
        </Flex>
    )
}