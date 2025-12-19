import type {FC} from "react";
import {Button, Card, Drawer, Flex, List, Result} from "antd";
import {useEffect, useMemo, useState} from "react";
import {useClientDrawerStore} from "@/features/Client/ClientDrawer";
import {ClientApi, useClientStore} from "@/entities/Client";
import type {ClientType} from "@/entities/Client";
import type {attendance_status, confirmation_status, LeadType} from "@/entities/Lead";
import {LeadApi, leadStatusesObj} from "@/entities/Lead";
import {Loading} from "@/shared/ui/Loading";
import cls from "./ClientDrawer.module.sass";
import {DeleteClientButton} from "@/features/Client/DeleteClientButton";
import {getDigitNumberFormat} from "@/shared/helpers/getDigitNumberFormat.ts";
import {minutesToHours} from "@/shared/helpers/minutesToHours.ts";


export const ClientDrawer:FC = () => {

    const {isOpen, setIsOpen} = useClientDrawerStore(state => state);
    const {clientId, setClientId} = useClientStore(state => state);
    const [loading, setLoading] = useState<boolean>(false);
    const [client, setClient] = useState<ClientType|null>(null);
    const [leads, setLeads] = useState<LeadType[]>([]);

    const fetchClientInfo = async(id: string) => {
        setLoading(true);

        try {
            const clientInfo = await ClientApi.getClient(id);

            if (!clientInfo) {
                setClient(null);
                setLeads([]);
                return;
            }

            setClient(clientInfo);

            const leads = await LeadApi.getLeadsByClientId(id);

            setLeads(leads);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (!clientId) {
            setLeads([]);
            setClient(null);
            return;
        }

        fetchClientInfo(clientId);
    }, [clientId]);

    const handleClose = () => {
        setIsOpen(false);
        setClientId(null);
    }


    const clientNotFound = (
        <Result
            status={'404'}
            title={'Информация о клиенте не найдена'}
            extra={<Button
                type={"primary"}
                onClick={handleClose}
            >
                Закрыть
            </Button>}
        />
    )

    const getStatusSpan = (value: string) => {
        const status = leadStatusesObj[value];

        return <span
            style={{
                background: status.color,
                color: '#000',
                fontWeight: 500
            }}
        >
            {status.locale}
        </span>
    }

    const getLeadStatus = (attendance_status: attendance_status, confirmation_status: confirmation_status) => {

        if (attendance_status === 'unknown') {
            return <Flex className={cls.leadsInfo__status}>{getStatusSpan(confirmation_status)}</Flex>

        }

        if (confirmation_status !== "pending" && attendance_status !== "unknown") {
            return (
                <Flex className={cls.leadsInfo__status}>
                    {getStatusSpan(confirmation_status)}
                    {getStatusSpan(attendance_status)}
                </Flex>
            )
        }
    }

    const clientLeadsInfo = () => {
        if (leads.length === 0) return (
            <h2 className={cls.leads__title}>Записей нет</h2>
        )

        return (
            <List
                header={<p className={cls.leads__title}>Записи</p>}
                dataSource={leads}
                bordered
                className={cls.leads}
                renderItem={(
                    {
                        id,
                        attendance_status,
                        comment,
                        services,
                        total_price,
                        scheduled_at,
                        confirmation_status
                    }: LeadType) =>
                    <List.Item key={id}>
                        <Card
                            className={cls.leadsInfo}
                            title={`Дата и время записи: ${new Date(scheduled_at).toLocaleString()}`}
                        >
                            {getLeadStatus(attendance_status, confirmation_status)}
                            <p className={cls.leadsInfo__text}>
                                Общая стоимость: <span>{getDigitNumberFormat(total_price)}</span> ₽
                            </p>
                            <p className={cls.leadsInfo__text}>
                                Общая продолжительность: <span>
                                    {minutesToHours(
                                        services
                                            .reduce((acc, service) => acc + service.duration, 0))
                                    }
                                </span>
                            </p>
                            <div>
                                <p className={cls.leadsInfo__text}>Список услуг:</p>
                                <ul>
                                    {services.map(({id, title}) =>
                                        <li key={id}>
                                            {title}
                                        </li>
                                    )}
                                </ul>
                            </div>
                            {comment &&
                                <p className={cls.leadsInfo__text}>
                                    Комментарий: <br/>
                                    <span style={{fontSize: 14}}>{comment}</span>
                                </p>
                            }
                        </Card>
                    </List.Item>
                }
            />
        )
    }

    const clientInfo = (client: ClientType) => {
        const {
            fullName,
            email,
            phone,
            details
        } = client;

        return (
            <Flex className={cls.wrapper}>
                <Flex className={cls.info}>
                    <p className={cls.info__name}>ФИО: <span>{fullName}</span></p>
                    <p className={cls.info__text}>Телефон: <span>{phone}</span></p>
                    <p className={cls.info__text}>Почта: <span>{email}</span></p>
                    {details &&
                        <Flex className={cls.info__details}>
                            <h4>Детали:</h4>
                            <p>{details}</p>
                        </Flex>
                    }
                </Flex>
                {clientLeadsInfo()}
            </Flex>
        )
    }


    const drawerUI = useMemo(() => {
        if (!client && loading) return <Loading autoHeight/>
        if (!client && !loading && isOpen) return clientNotFound;
        if (client && !loading) return clientInfo(client);
    }, [loading, client, isOpen])

    return (
        <Drawer
            title={'Просмотр информации о клиенте'}
            extra={client && <DeleteClientButton/>}
            open={isOpen}
            onClose={handleClose}
            width={800}
        >
            {drawerUI}
        </Drawer>
    )
}