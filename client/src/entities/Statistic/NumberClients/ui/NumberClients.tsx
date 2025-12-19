import type {FC} from "react";
import {Flex} from "antd";
import cls from "./NumberClients.module.sass";
import {useEffect, useMemo, useState} from "react";
import {ClientApi} from "@/entities/Client";
import {Loading} from "@/shared/ui/Loading";
import {getDigitNumberFormat} from "@/shared/helpers/getDigitNumberFormat.ts";

export const NumberClients:FC = () => {

    const [loading, setLoading] = useState<boolean>(false);
    const [total, setTotal] = useState<number|null>(null);

    const fetchClientsCount = async() => {
        setLoading(true);

        try {
            const data = await ClientApi.getAllClientsCount();
            setTotal(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }


    useEffect(() => {
        fetchClientsCount();
    }, []);

    const UI = useMemo(() => {
        if (loading && total === null) return <Loading autoHeight/>
        if (!loading && total) {
            return (
                <h3 className={cls.card__number}>{getDigitNumberFormat(total)}</h3>
            )
        }
    }, [total, loading])

    return (
        <Flex className={cls.card}>
            <h2 className={cls.card__title}>Число клиентов</h2>
            {UI}
        </Flex>
    )
}