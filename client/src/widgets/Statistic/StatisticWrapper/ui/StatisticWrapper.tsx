import type {FC} from "react";
import {Flex} from "antd";
import cls from "./StatisticWrapper.module.sass";
import {NumberClients} from "@/entities/Statistic/NumberClients";
import {LeadPie} from "@/entities/Statistic/LeadPie";
import {MonetaryChart} from "@/entities/Statistic/MonetaryChart";

export const StatisticWrapper:FC = () => {
    return (
        <Flex className={cls.wrapper}>
            <Flex className={cls.wrapper__column}>
                <LeadPie/>
                <NumberClients/>
            </Flex>
            <Flex className={cls.wrapper__column}>
                <MonetaryChart/>
            </Flex>
        </Flex>
    )
}