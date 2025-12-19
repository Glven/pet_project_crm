import type {FC} from "react";
import {Button} from "antd";
import {PlusOutlined} from "@ant-design/icons";
import {useState} from "react";
import {ServiceModalForm} from "@/features/Service/ServiceModalForm";

export const AddServiceButton:FC = () => {

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const handleCancel = () => setIsModalOpen(false);

    return (
        <>
            <Button
                icon={<PlusOutlined/>}
                type={'primary'}
                className={'custom-btn'}
                onClick={() => setIsModalOpen(true)}
            >
                Добавить
            </Button>
            <ServiceModalForm
                isModalOpen={isModalOpen}
                handleCancel={handleCancel}
                mode={'create'}
            />
        </>
    )
}