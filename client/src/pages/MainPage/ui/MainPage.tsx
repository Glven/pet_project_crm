import {FC} from "react";
import {useSetMenuKey} from "@/features/Layout/Sidebar/SidebarMenu";
import cls from "./MainPage.module.sass";
import {StatisticWrapper} from "@/widgets/Statistic/StatisticWrapper";
import {Flex} from "antd";

export const MainPage:FC = () => {

    useSetMenuKey('main')

    return (
        <Flex className={cls.main}>
            <h1 className={cls.title}>Beauty CRM</h1>
            <StatisticWrapper/>
        </Flex>
    )
}