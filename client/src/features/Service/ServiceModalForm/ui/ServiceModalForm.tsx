import type {FC} from "react";
import {memo, useEffect} from "react";
import type {ServiceType} from "@/entities/Service";
import {Button, Flex, Form, Input, InputNumber, Modal, TimePicker} from "antd";
import {ServiceApi} from "@/entities/Service";
import {useEditStore} from "@/features/EditFlag";
import type { Dayjs } from 'dayjs';
import dayjs from "dayjs";

interface Props {
    service?: ServiceType
    isModalOpen: boolean
    handleCancel: () => void
    mode: 'create'|'update'
}

interface Values extends Omit<ServiceType, 'id' | 'duration'> {
    duration: Dayjs
}

const ServiceModalFormComp:FC<Props> = (
    {
        isModalOpen,
        handleCancel,
        mode,
        service
    }) => {

    const [form] = Form.useForm();
    const setIsEdit = useEditStore(state => state.setIsEdit);

    const handleReset = () => {
        form.resetFields();
        handleCancel();
    }

    const minutesToDayjs = (minutes: number) => {
        return dayjs()
            .startOf('day')
            .hour(Math.floor(minutes / 60))
            .minute(minutes % 60);
    };

    const setFormValue = (service: ServiceType) => {

        const {title, duration, price, description} = service;

        form.setFieldsValue({
            'title': title,
            'price': price,
            'description': description,
            'duration': minutesToDayjs(duration)
        })
    }

    useEffect(() => {
        if (mode !== "update" || !service) return;

        setFormValue(service);
    }, [mode, service]);

    const handleSubmit = async(values: Values) => {

        const newValues: Omit<ServiceType, 'id'> = {
            ...values,
            duration: values.duration.hour() * 60 + values.duration.minute()
        }

        let data: ServiceType|null;

        if (mode === 'create') {
            data = await ServiceApi.addService(newValues);
        } else if (mode === 'update' && service) {
            data = await ServiceApi.updateService({id: service.id, ...newValues});
        }

        if (data) {
            handleReset();
            setIsEdit(true);
        }
        form.resetFields();
    }

    return (
        <Modal
            open={isModalOpen}
            footer={[]}
            title={`Форма ${mode === 'create' ? 'добавления' : 'редактирования'} услуги`}
            onCancel={handleCancel}
        >
            <Form
                layout={"vertical"}
                form={form}
                onFinish={handleSubmit}
            >
                <Form.Item
                    name={'title'}
                    label={'Название услуги'}
                    rules={[{
                        required: true,
                        message: 'Поле необходимо заполнить'
                    }]}
                >
                    <Input placeholder={'Маникюр, педикюр...'}/>
                </Form.Item>
                <Form.Item
                    name={'price'}
                    label={'Цена услуги'}
                    rules={[{
                        required: true,
                        message: 'Поле необходимо заполнить',
                    }]}
                >
                    <InputNumber
                        min={0}
                        prefix={'₽'}
                        precision={0}
                        formatter={(value) =>
                            `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
                        }
                        step={100}
                        style={{width: '100%'}}
                        placeholder={'1000'}
                    />
                </Form.Item>
                <Form.Item
                    name={'duration'}
                    label={'Продолжительность услуги'}
                    rules={[{
                        required: true,
                        message: 'Поле необходимо заполнить'
                    }]}
                >
                    <TimePicker
                        style={{width: '100%'}}
                        placeholder={'00:00'}
                        showNow={false}
                        minuteStep={5}
                        format={'HH:mm'}
                    />
                </Form.Item>
                <Form.Item
                    name={'description'}
                    label={'Дополнительно описание услуги (необязательно)'}
                >
                    <Input.TextArea style={{resize: 'none'}} rows={6} />
                </Form.Item>
                <Form.Item>
                    <Flex gap={20}>
                        <Button
                            type={'primary'}
                            htmlType={'submit'}
                            className={'custom-btn'}
                        >
                            {mode === 'create' ? 'Добавить' : 'Сохранить'}
                        </Button>
                        <Button
                            danger
                            onClick={handleReset}
                        >
                            Отменить
                        </Button>
                    </Flex>
                </Form.Item>
            </Form>
        </Modal>
    )

}

export const ServiceModalForm = memo(ServiceModalFormComp)