import type {FC} from "react";
import {Button, Tooltip} from "antd";
import {memo} from "react";
import {DeleteOutlined} from "@ant-design/icons";
import {ServiceApi} from "@/entities/Service";
import {useEditStore} from "@/features/EditFlag";

interface Props {
    id: string
}

const DeleteServiceComp:FC<Props> = ({id}) => {

    const setIsEdit = useEditStore(state => state.setIsEdit);

    const handleClick = async() => {
        await ServiceApi.deleteService(id);
        setIsEdit(true);
    }

    return (
        <Tooltip
            title={'Удалить'}
        >
            <Button
                type={"link"}
                onClick={handleClick}
                icon={<DeleteOutlined/>}
            />
        </Tooltip>
    )
}

export const DeleteService = memo(DeleteServiceComp)