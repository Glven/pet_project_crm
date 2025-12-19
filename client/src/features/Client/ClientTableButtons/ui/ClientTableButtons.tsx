import type {FC} from "react";
import {Button, Flex, Tooltip} from "antd";
import cls from "./ClientTableButtons.module.sass"
import {DeleteOutlined, EyeOutlined} from "@ant-design/icons";
import {memo} from "react";
import {ClientApi, useClientStore} from "@/entities/Client";
import {useEditStore} from "@/features/EditFlag";
import {ClientEdit} from "./ClientEdit.tsx";
import {useClientDrawerStore} from "@/features/Client/ClientDrawer";

interface Props {
    id: string
}


const ClientTableButtonsComp:FC<Props> = ({id}) => {

    const setIsEdit = useEditStore(state => state.setIsEdit)
    const setClientId = useClientStore(state => state.setClientId);
    const toggleDrawer = useClientDrawerStore(state => state.setIsOpen);

    const handleDelete = async() => {
        await ClientApi.deleteClient(id);
        setIsEdit(true);
    }

    const handleEdit = () => {
        setClientId(id);
        toggleDrawer(true);
    }


    return (
        <Flex className={cls.buttons}>
            <Tooltip
                title={'Просмотр'}
            >
                <Button
                    type={'link'}
                    onClick={handleEdit}
                    icon={<EyeOutlined/>}
                />
            </Tooltip>
            <ClientEdit id={id}/>
            <Tooltip title={'Удалить'}>
                <Button
                    onClick={handleDelete}
                    icon={<DeleteOutlined/>}
                    type={"link"}
                />
            </Tooltip>
        </Flex>
    )
}

export const ClientTableButtons = memo(ClientTableButtonsComp);