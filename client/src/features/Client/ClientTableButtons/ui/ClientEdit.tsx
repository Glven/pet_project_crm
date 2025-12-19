import type {FC} from "react";
import {Button, Tooltip} from "antd";
import {EditOutlined} from "@ant-design/icons";
import {useState} from "react";
import {ClientModalForm} from "@/features/Client/ClienModalForm";

interface Props {
    id: string
}

export const ClientEdit:FC<Props> = ({id}) => {

    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const handleCancel = () => setIsModalOpen(false);

    return (
        <>
            <Tooltip
                title={'Редактировать'}
            >
                <Button
                    icon={<EditOutlined/>}
                    type={"link"}
                    onClick={() => setIsModalOpen(true)}
                />
            </Tooltip>
            {isModalOpen &&
                <ClientModalForm
                    mode={'update'}
                    isModalOpen={isModalOpen}
                    handleCancel={handleCancel}
                    id={id}
                />
            }
        </>
    )
}