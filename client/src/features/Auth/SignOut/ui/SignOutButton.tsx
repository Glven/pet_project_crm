import type {FC} from "react";
import {useSidebarStore} from "@/entities/Layout/Sidebar";
import {useMemo} from "react";
import {Button, Flex, Tooltip} from "antd";
import cls from "./SignOutButton.module.sass";
import {clsx} from "clsx";
import {LogoutOutlined} from "@ant-design/icons";
import {useAdminStore} from "@/entities/Admin";

export const SignOutButton:FC = () => {

    const isSidebarOpen = useSidebarStore(state => state.isSidebarOpen);
    const setIsAuth = useAdminStore(state => state.setIsAuth);

    const handleClick = () => {
        setIsAuth(false);
        localStorage.removeItem('token')
    }

    const UI = useMemo(() => {
        if (!isSidebarOpen) {
            return (
                <Tooltip
                    title={'Выход'}
                    placement={"right"}
                >
                    <Button
                        className={cls.btn}
                        type={'text'}
                        onClick={handleClick}
                        icon={<LogoutOutlined/>}
                    />
                </Tooltip>
            )
        }
        return (
            <Button
                onClick={handleClick}
                className={clsx(cls.btn, cls.btnActive)}
            >
                <span className={cls.btnActive__text}>Выход</span>
                <LogoutOutlined/>
            </Button>
        )
    }, [isSidebarOpen])

    return (
        <Flex
            className={clsx(
                cls.btnWrapper,
                isSidebarOpen && cls.btnWrapper__Active
            )}
        >
            {UI}
        </Flex>
    )
}