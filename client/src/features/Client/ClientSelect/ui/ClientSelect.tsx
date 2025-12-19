import type {FC} from "react";
import {Button, Divider, Form, Select, Space} from "antd";
import {ClientApi} from "@/entities/Client";
import type {ClientType} from "@/entities/Client";
import {useCallback, useEffect, useRef, useState} from "react";
import {useSearch} from "@/features/Search";
import {debounce} from "@/shared/helpers/debounce.ts";
import {Loading} from "@/shared/ui/Loading";
import {PlusOutlined} from "@ant-design/icons";
import {ClientModalForm} from "@/features/Client/ClienModalForm";
import type {FormInstance} from "antd/lib";

interface Props {
    form: FormInstance<any>
}

export const ClientSelect:FC<Props> = ({form}) => {

    const [clients, setClients] = useState<ClientType[]>([]);
    const {searchText, handleSearch} = useSearch();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [value, setValue] = useState<string|null>(null);
    const [newClient, setNewClient] = useState<ClientType|null>(null);

    const justAddedClientRef = useRef<boolean>(false);

    const handleSetNewClient = (client: ClientType) => {

        justAddedClientRef.current = true;

        setNewClient(client);
        setValue(client.id);
        form.setFieldValue('clientId', client.id);

        setClients([client]);

        handleSearch('')

    }

    const handleCancel = () => setIsModalOpen(false);

    const fetchClients = async(query: string|null) => {
        try {
            const data = await ClientApi.searchClient(query);

            setClients(data);
            setIsLoading(false)
        } catch (e) {
            console.error(e);
        }
    }

    const searchCb = useCallback((searchText: string|null) => {
        if (!searchText) {
            setIsLoading(false);
            return;
        }
        debounce(() => fetchClients(searchText), 750)()
    }, [])

    useEffect(() => {
        setIsLoading(true);
        searchCb(searchText);

        if (searchText && !justAddedClientRef.current) {
            setValue(null);
            setNewClient(null);
        }

        justAddedClientRef.current = false;
    }, [searchText]);


    const handleChange = (val: string|null) => {
        setClients(clients.filter(c => c.id === val));
        setValue(val);
    }

    return (
        <>
            <Form.Item
                name={'clientId'}
                label={'Клиент'}
                rules={[{
                    required: true,
                    message: "Это поле необходимо заполнить"
                }]}
            >
                <Select
                    showSearch
                    filterOption={false}
                    loading={isLoading}
                    placeholder={'Введите клиента'}
                    notFoundContent={isLoading ? <Loading autoHeight/> : searchText ? "Клиент не найден" : 'Необходимо ввести клиента'}
                    searchValue={searchText as string|undefined}
                    onSearch={handleSearch}
                    options={clients.map(client => ({
                        value: client.id,
                        label: client.fullName
                    }))}
                    value={value}
                    onChange={handleChange}
                    popupRender={menu => (
                        <>
                            {menu}
                            <Divider style={{ margin: '8px 0' }} />
                            <Space style={{ padding: '0 8px 4px' }}>
                                <Button
                                    type="text"
                                    icon={<PlusOutlined />}
                                    onClick={() => setIsModalOpen(true)}
                                >
                                    Добавить пользователя
                                </Button>
                            </Space>
                        </>
                    )}
                />
            </Form.Item>

            <ClientModalForm
                mode={'create'}
                isModalOpen={isModalOpen}
                handleCancel={handleCancel}
                handleSetNewClient={handleSetNewClient}
            />
        </>
    )
}