import type {FC} from "react";
import {Button, message} from "antd";
import {ClientApi, useClientStore} from "@/entities/Client";
import {useClientDrawerStore} from "@/features/Client/ClientDrawer";

export const DeleteClientButton:FC = () => {
    const {setClientId, clientId} = useClientStore(state => state);
    const setIsOpen = useClientDrawerStore(state => state.setIsOpen);

    const handleClick = async() => {
        if (!clientId) return;
        await ClientApi.deleteClient(clientId);
        message.success('Пользователь удален');
    }

    return <Button
        onClick={handleClick}
        type={"primary"}
        danger
    >
        Удалить
    </Button>
}