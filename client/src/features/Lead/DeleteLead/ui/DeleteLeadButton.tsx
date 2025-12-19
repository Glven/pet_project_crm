import type {FC} from "react";
import {Button, Tooltip} from "antd";
import {memo} from "react";
import {LeadApi, useLeadStore} from "@/entities/Lead";
import {useEditStore} from "@/features/EditFlag";
import {DeleteOutlined} from "@ant-design/icons";
import {useLeadDrawerStore} from "@/features/Lead/LeadDrawer";

interface Props {
    id: string
}

const DeleteLeadButtonComp:FC<Props> = ({id}) => {

    const setIsEdit = useEditStore(state => state.setIsEdit);
    const setLead = useLeadStore(state => state.setLead);
    const handleClose = useLeadDrawerStore(state => state.handleClose)

    const handleCLick = async() => {
        await LeadApi.deleteLead(id).then();
        setIsEdit(true);
        setLead(null);
        handleClose();
    }

    return (
        <Button
            type={"primary"}
            danger
            icon={<DeleteOutlined/>}
            onClick={handleCLick}
        >
            Удалить
        </Button>
    )
}

export const DeleteLeadButton = memo(DeleteLeadButtonComp)

