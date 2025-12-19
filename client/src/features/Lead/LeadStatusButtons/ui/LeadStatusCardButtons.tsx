import type {FC, ReactNode} from "react";
import type {attendance_status, confirmation_status, LeadType} from "@/entities/Lead";
import {useMemo} from "react";
import {Button, Flex} from "antd";
import cls from "./LeadStatusCardButtons.module.sass";
import {useEditStore} from "@/features/EditFlag";
import {LeadApi} from "@/entities/Lead";

interface Props {
    lead: LeadType
}

type HandleChange = (status_field: 'confirmation_status' | 'attendance_status', status: attendance_status | confirmation_status) => Promise<void>
type GetButton = (text: string, cbFn: () => void, danger?: boolean) => ReactNode

export const LeadStatusCardButtons:FC<Props> = ({lead}) => {

    const setIsEdit = useEditStore(state => state.setIsEdit);

    const {
        attendance_status,
        confirmation_status
    } = lead;

    const getButton: GetButton = (text, callbackFN, danger = false) => {
        return <Button
            onClick={callbackFN}
            size={"small"}
            type={"primary"}
            danger={danger}
            className={cls.btn}
        >
            {text}
        </Button>
    }

    const handleChange: HandleChange = async(status_field, status) => {
        try {
            const data = await LeadApi.updateLead({
                id: lead.id,
                attendance_status: status_field === 'attendance_status' ? status as attendance_status : lead.attendance_status,
                confirmation_status: status_field === 'confirmation_status' ? status as confirmation_status : lead.confirmation_status
            })

            if (!data) return;

            setIsEdit(true);
        } catch (e) {
            console.error(e);
        }
    }

    const buttonUI = useMemo(() => {
        if (confirmation_status === 'pending' && attendance_status === 'unknown') {
            return (
                <Flex className={cls.wrapper}>
                    {getButton('Подтвердил', () => handleChange('confirmation_status', 'confirmed'))}
                    {getButton('Не подтвердил', () => handleChange('confirmation_status', 'rejected'), true)}
                </Flex>
            )
        }
        if (confirmation_status !== 'pending' && attendance_status === 'unknown') {
            return (
                <Flex className={cls.wrapper}>
                    {confirmation_status === 'rejected' &&
                        getButton('Подвердил', () => handleChange('confirmation_status', 'confirmed'))
                    }
                    {getButton('Завершён', () => handleChange('attendance_status', 'completed'))}
                    {getButton('Отменён', () => handleChange('attendance_status', 'no_show'), true)}
                </Flex>
            )
        }
    }, [attendance_status, confirmation_status]);

    return buttonUI
}