import type {FC} from "react";
import type {DateFilterType} from "@/features/Lead/DateFilter";
import {Flex, Select} from "antd";
import {memo} from "react";
import {useDateFilter} from "@/features/Lead/DateFilter";
import cls from "./DateFIlter.module.sass";

interface Props {
    filterDate: DateFilterType
}


const DateFilterComp:FC<Props> = ({filterDate}) => {


    const {
        options,
        value,
        handleChangeValue,
        DateUI
    } = useDateFilter(filterDate);

    return (
        <Flex className={cls.wrapper}>
            <Select
                className={cls.select}
                options={options}
                value={value}
                onChange={handleChangeValue}
                defaultValue={'all'}
            />
            {DateUI}
        </Flex>
    )
}

export const DateFilter = memo(DateFilterComp);