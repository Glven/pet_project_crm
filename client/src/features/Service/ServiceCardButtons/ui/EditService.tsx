import type {FC} from "react";
import {Button, Tooltip} from "antd";
import {EditOutlined} from "@ant-design/icons";
import {memo, useState} from "react";
import type {ServiceType} from "@/entities/Service";
import {ServiceModalForm} from "@/features/Service/ServiceModalForm";

interface Props {
    service: ServiceType
}

const EditServiceComp:FC<Props> = ({service}) => {

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const handleCancel = () => setIsModalOpen(false);

    return (
        <>
            <Tooltip
                title={'Редактировать'}
            >
                <Button
                    type={"link"}
                    icon={<EditOutlined/>}
                    onClick={() => setIsModalOpen(true)}
                />
            </Tooltip>
            {isModalOpen &&
                <ServiceModalForm
                    isModalOpen={isModalOpen}
                    handleCancel={handleCancel}
                    mode={'update'}
                    service={service}
                />
            }
        </>
    )
}

export const EditService = memo(EditServiceComp)