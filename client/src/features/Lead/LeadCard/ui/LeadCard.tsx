import type {FC} from "react";
import type {LeadType} from "@/entities/Lead";
import {Button, Flex} from "antd";
import cls from "./LeadCard.module.sass";
import {useLeadStore} from "@/entities/Lead";
import {useLeadDrawerStore} from "@/features/Lead/LeadDrawer";
import {LeadStatusCardButtons} from "@/features/Lead/LeadStatusButtons";
import {getDigitNumberFormat} from "@/shared/helpers/getDigitNumberFormat.ts";

interface Props {
    lead: LeadType
    key: string
}

export const LeadCard:FC<Props> = ({lead}) => {

    const {setLead, setIsLeadAdd} = useLeadStore(state => state);
    const handleOpen = useLeadDrawerStore(state => state.handleOpen);

    const {
        scheduled_at,
        client: {fullName, phone},
        total_price,
    } = lead;

    const handleClick = () => {
        setLead(lead);
        setIsLeadAdd(false);
        handleOpen();
    }

    return (
        <Flex
            className={cls.card}
        >
            <Flex className={cls.cardHeader}>
                <p className={cls.cardHeader__info}>
                    {fullName}
                </p>
                <Button
                    type={"link"}
                    className={cls.cardHeader__button}
                    onClick={handleClick}
                >
                    Детали
                </Button>
            </Flex>
            <LeadStatusCardButtons lead={lead}/>
            <div>
                <p className={cls.card__description}>
                    Дата записи: <span>{new Date(scheduled_at).toLocaleString()}</span>
                </p>
                <p className={cls.card__description}>
                    Общая стоимость: <span>{getDigitNumberFormat(total_price)}</span> ₽
                </p>
            </div>
        </Flex>
    )
}

