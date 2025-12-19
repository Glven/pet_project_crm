import type {FC} from "react";
import {ServiceApi} from "@/entities/Service";
import type {ServiceType} from "@/entities/Service";
import {Form, Select} from "antd";
import {useEffect, useState} from "react";
import {getDigitNumberFormat} from "@/shared/helpers/getDigitNumberFormat.ts";

interface Props {
    handleChange?: (serviceIds: string[]) => void
}

export const ServiceSelect:FC<Props> = ({handleChange}) => {
    const [services, setServices] = useState<ServiceType[]>([]);

    const fetchServices = async() => {
        try {
            const data = await ServiceApi.getAllServices();

            setServices(data);
        } catch (e) {
            console.error(e)
        }
    }

    useEffect(() => {
        fetchServices();
    }, []);

    return (
        <Form.Item
            name={'serviceIds'}
            label={'Услуги'}
            rules={[{
                required: true,
                message: 'Это поле необходимо заполнить'
            }]}
        >
            <Select
                options={services.map(({id: value, title, price}) => ({
                    value,
                    label: `${title} (${getDigitNumberFormat(price)} ₽)`
                }))}
                onChange={e => {
                    handleChange && handleChange(e);
                }}
                placeholder={'Выберите услугу(и)'}
                mode={'multiple'}
                showSearch
                filterSort={(optionA, optionB) =>
                    (optionA?.label ?? '').toLowerCase().localeCompare((optionB?.label ?? '').toLowerCase())}
                optionFilterProp={'label'}
            />
        </Form.Item>
    )
}