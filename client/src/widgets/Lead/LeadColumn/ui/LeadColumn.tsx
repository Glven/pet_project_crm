import type {FC} from "react";
import {Flex} from "antd";
import {memo} from "react";
import type {LeadStatusType, LeadType} from "@/entities/Lead";
import cls from "./LeadColumn.module.sass";
import {LeadCard} from "@/features/Lead/LeadCard";
import {Loading} from "@/shared/ui/Loading";

interface Props {
    leads: LeadType[]
    leadStatus: LeadStatusType
    isLoading: boolean
    key: string
}

export const LeadColumnComp:FC<Props> = ({leads, leadStatus, isLoading}) => {
    return (
        <Flex className={cls.column}>
            <p
                className={cls.column__title}
                style={{background: leadStatus.values.color}}
            >
                {leadStatus.values.locale}
            </p>

            <Flex className={cls.column__wrapper}>
                {isLoading ?
                    <Loading autoHeight/> :
                    leads.map(lead => <LeadCard key={lead.id} lead={lead}/>)
                }
            </Flex>
        </Flex>
    );
}

export const LeadColumn = memo(LeadColumnComp)