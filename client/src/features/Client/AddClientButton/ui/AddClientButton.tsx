import type {FC} from "react";
import {Button} from "antd";

import {useState} from "react";
import {PlusOutlined} from "@ant-design/icons";
import {ClientModalForm} from "@/features/Client/ClienModalForm";


export const AddClientButton:FC = () => {

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const handleClose = () => setIsModalOpen(false);

    return (
        <>
            <Button
                type={"primary"}
                className={'custom-btn'}
                onClick={() => {
                    setIsModalOpen(true)
                }}
                icon={<PlusOutlined/>}
            >
                Добавить клиента
            </Button>
            <ClientModalForm
                mode={'create'}
                isModalOpen={isModalOpen}
                handleCancel={handleClose}
            />
        </>
    )
}