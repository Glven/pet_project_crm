import type {FC} from "react";
import {AutoComplete, Button, Flex, Form, Input, message as msg, Modal} from "antd";
import {useCallback, useEffect, useState} from "react";
import {MaskedInput} from "antd-mask-input";
import type {ClientType} from "@/entities/Client";
import {ClientApi} from "@/entities/Client";
import {useEditStore} from "@/features/EditFlag";

interface Props {
    mode: 'create'|'update'
    isModalOpen: boolean
    handleCancel: () => void
    id?: string
    handleSetNewClient?: (client: ClientType) => void
}

export const ClientModalForm:FC<Props> = ({mode, isModalOpen, handleCancel, id, handleSetNewClient}) => {
    const [form] = Form.useForm();
    const setIsEdit = useEditStore(state => state.setIsEdit);
    const [client, setClient] = useState<ClientType|null>(null);

    const fetchClient = async(id: string) => {

        try {
            const data = await ClientApi.getClient(id);
            setClient(data);
        } catch (e) {

        }
    }

    useEffect(() => {
        if (mode !== 'update' || !id) return;

        fetchClient(id);
    }, [mode, id]);

    useEffect(() => {
        if (!client) return;

        const {
            surname,
            name,
            patronymic,
            details,
            phone,
            email
        } = client;

        form.setFieldsValue({
            'surname': surname,
            'name': name,
            'patronymic': patronymic,
            'email': email,
            'phone': phone,
            'details': details
        })
    }, [client]);

    const handleReset = () => {
        handleCancel();
        form.resetFields();
    }

    const handleSubmit = async(values: Omit<ClientType, 'id'>) => {

        let data: ClientType|null;

        if (mode === 'create') {
            data = await ClientApi.addClient(values)
        } else if (mode === 'update' && id) {
            data = await ClientApi.updateClient({id, ...values});
        }

        if (data) {
            handleReset();
            handleSetNewClient && handleSetNewClient(data);
            setIsEdit(true);
        }
        form.resetFields();
    }

    return (
        <Modal
            title={`Форма ${mode === 'create' ? 'добавления' : 'редакторивания'} клиента`}
            open={isModalOpen}
            footer={[]}
            onCancel={handleReset}
        >
            <Form
                form={form}
                layout={"vertical"}
                onFinish={handleSubmit}
            >
                <Form.Item
                    name={'surname'}
                    label={'Фамилия'}
                    rules={[{required: true, message: 'Поле необходимо заполнить'}]}
                >
                    <Input placeholder={'Фамилия'}/>
                </Form.Item>
                <Form.Item
                    name={'name'}
                    label={'Имя'}
                    rules={[{required: true, message: 'Поле необходимо заполнить'}]}
                >
                    <Input placeholder={'Имя'}/>
                </Form.Item>
                <Form.Item
                    name={'patronymic'}
                    label={'Отчество'}
                >
                    <Input placeholder={'Отчество (необязательно)'}/>
                </Form.Item>
                <Form.Item
                    name={'phone'}
                    label={'Телефон'}
                    rules={[{required: true, message: 'Поле необходимо заполнить'}]}
                >
                    <MaskedInput
                        mask={'+7 (000) 000-00-00'}
                        placeholder={'+7 (___) ___-__-__'}
                    />
                </Form.Item>
                <Form.Item
                    name={'email'}
                    label={'Email'}
                    rules={[{required: true, message: 'Поле необходимо заполнить'}]}
                >
                    <Input placeholder={'example@gmail.com'}/>
                </Form.Item>
                <Form.Item
                    name={'details'}
                    label={'Дополнительное описание клиента'}
                >
                    <Input.TextArea rows={6} style={{resize: 'none'}}/>
                </Form.Item>
                <Form.Item>
                    <Flex gap={20}>
                        <Button
                            className={'custom-btn'}
                            type={"primary"}
                            htmlType={'submit'}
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
    );
}