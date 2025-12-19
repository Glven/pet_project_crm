import type {FC} from "react";
import {Flex} from "antd";
import type {LeadType} from "@/entities/Lead";
import cls from "./LeadInfo.module.sass";
import {useMemo} from "react";
import {minutesToHours} from "@/shared/helpers/minutesToHours.ts";
import {getDigitNumberFormat} from "@/shared/helpers/getDigitNumberFormat.ts";
import {leadStatusesObj} from "@/entities/Lead";

interface Props {
    lead: LeadType
}

export const LeadInfo:FC<Props> = ({lead}) => {

    const {
        attendance_status,
        services,
        scheduled_at,
        confirmation_status,
        comment,
        total_price,
        client: {
            fullName,
            email,
            phone,
            details,
        }
    } = lead;

    const summaryDuration = useMemo(() => {
        const minutes = services.reduce((acc, item) => acc + item.duration, 0);
        return minutesToHours(minutes);
    }, [services]);

    const statuses = useMemo(() => {
        if (attendance_status === 'unknown') {
            return <span
                style={{background: leadStatusesObj[confirmation_status].color}}
            >
                {leadStatusesObj[confirmation_status].locale}
            </span>
        }

        if (confirmation_status !== 'pending' && attendance_status !== "unknown") {
            return <>
                <span
                    style={{background: leadStatusesObj[confirmation_status].color}}
                >
                    {leadStatusesObj[confirmation_status].locale}
                </span>
                <span
                    style={{background: leadStatusesObj[attendance_status].color}}
                >
                    {leadStatusesObj[attendance_status].locale}
                </span>
            </>
        }
    }, [confirmation_status, attendance_status])

    return (
        <Flex className={cls.wrapper}>

            <Flex className={cls.wrapper__column}>
                <Flex className={cls.info}>
                    <h3 className={cls.info__title}>Основная информация</h3>
                    <Flex className={cls.info__content}>
                        <Flex className={cls.info__status}>
                            {statuses}
                        </Flex>
                        <p>Клиент: {fullName}</p>
                        <p>Дата записи: {new Date(scheduled_at).toLocaleString()}</p>
                        <p>Общая продолжительность: {summaryDuration}</p>
                        {comment &&
                            <p>Комментарий: {comment}</p>
                        }
                    </Flex>
                </Flex>
                <Flex className={cls.info}>
                    <h3 className={cls.info__title}>Услуги</h3>
                    <Flex className={cls.info__content}>
                        <Flex className={cls.info__content}>
                            {services.map(({title, description, id}) =>
                                <div key={id}>
                                    <p>{title}</p>
                                    {description && <p>Описание: {description}</p>}
                                </div>
                            )}
                        </Flex>
                        <p>Общая стоимость: {getDigitNumberFormat(total_price)} ₽</p>
                    </Flex>
                </Flex>
            </Flex>

            <Flex className={cls.wrapper__column}>
                <Flex className={cls.info}>
                    <h3 className={cls.info__title}>Информация о клиенте</h3>
                    <Flex className={cls.info__content}>
                        <p>ФИО: {fullName}</p>
                        <p>Телефон: {phone}</p>
                        <p>Email: {email}</p>
                        {details &&
                            <p>Дополнительно: <br/> <br/> {details}</p>
                        }
                    </Flex>
                </Flex>
            </Flex>
        </Flex>
    )
}